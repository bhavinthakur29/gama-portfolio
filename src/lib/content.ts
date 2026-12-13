import { cacheLife } from "next/cache";

// Branches, gallery photos and testimonials are edited in Sanity Studio
const PROJECT_ID = "bbbvhf89";
const DATASET = "production";

const query = `{
  "branches": *[_type == "branch"] | order(order asc) {
    "slug": slug.current, name, short, location, blurb, phone, isMain
  },
  "gallery": *[_type == "galleryPhoto" && defined(image.asset)] | order(order asc) {
    label, alt,
    "url": image.asset->url,
    "width": image.asset->metadata.dimensions.width,
    "height": image.asset->metadata.dimensions.height,
    "crop": image.crop,
    "hotspot": image.hotspot
  },
  "testimonials": *[_type == "testimonial"] | order(order asc) { name, text }
}`;

export type Branch = {
  slug: string;
  name: string;
  short: string | null;
  location: string;
  blurb: string | null;
  phone: string | null;
  isMain: boolean | null;
};

export type GalleryPhoto = {
  label: string;
  alt: string;
  src: string;
  position: string;
};

export type Testimonial = { name: string; text: string };

type RawImage = {
  url: string;
  width: number;
  height: number;
  crop: { top: number; bottom: number; left: number; right: number } | null;
  hotspot: { x: number; y: number } | null;
};

export type Photo = { src: string; position: string };

// Applies the crop and hotspot chosen in the Studio
function toImage({ url, width, height, crop, hotspot }: RawImage): Photo {
  const { top = 0, bottom = 0, left = 0, right = 0 } = crop ?? {};
  const w = 1 - left - right;
  const h = 1 - top - bottom;
  const rect = [left * width, top * height, w * width, h * height]
    .map(Math.round)
    .join(",");
  const percent = (n: number) => Math.round(Math.min(Math.max(n, 0), 1) * 100);

  return {
    src: `${url}?rect=${rect}&w=1600&fit=max`,
    position: `${percent(((hotspot?.x ?? 0.5) - left) / w)}% ${percent(((hotspot?.y ?? 0.5) - top) / h)}%`,
  };
}

async function sanity<T>(query: string, params: Record<string, string> = {}) {
  const search = new URLSearchParams({ perspective: "published", query });
  for (const [key, value] of Object.entries(params)) {
    search.set(`$${key}`, JSON.stringify(value));
  }

  const res = await fetch(
    `https://${PROJECT_ID}.apicdn.sanity.io/v2025-02-19/data/query/${DATASET}?${search}`,
    { signal: AbortSignal.timeout(10_000) },
  );
  // Failing here keeps the previous version of the page online
  if (!res.ok) throw new Error(`Sanity request failed: ${res.status}`);

  return ((await res.json()) as { result: T }).result;
}

// Look for changes at most once a minute, keep the last good copy for a week
const freshness = { stale: 60, revalidate: 60, expire: 60 * 60 * 24 * 7 };

export async function getContent() {
  "use cache";
  cacheLife(freshness);

  const result = await sanity<{
    branches: Branch[];
    gallery: (RawImage & { label: string; alt: string })[];
    testimonials: Testimonial[];
  }>(query);

  return {
    ...result,
    gallery: result.gallery.map((p) => ({
      label: p.label,
      alt: p.alt,
      ...toImage(p),
    })),
  };
}

const image = `{
  "url": asset->url,
  "width": asset->metadata.dimensions.width,
  "height": asset->metadata.dimensions.height,
  crop, hotspot
}`;

const branchQuery = `*[_type == "branch" && slug.current == $slug && isMain != true][0] {
  "slug": slug.current, name, short, location, blurb, phone, whatsapp,
  intro, "heroPhoto": heroPhoto ${image},
  founded, students, rating, reviewCount,
  batches, programmes,
  instructors[] { name, rank, note, "photo": photo ${image} },
  strengths,
  "photos": photos[defined(asset)] {
    "label": caption, alt,
    "url": asset->url,
    "width": asset->metadata.dimensions.width,
    "height": asset->metadata.dimensions.height,
    crop, hotspot
  },
  achievements[] | order(date desc) { title, date, details, "photo": photo ${image} },
  reviews, reviewUrl, address, mapUrl, faqs
}`;

type Optional<T> = T | null;
type MaybeImage = Optional<Partial<RawImage>>;

type RawBranch = Branch & {
  whatsapp: Optional<string>;
  intro: Optional<string>;
  heroPhoto: MaybeImage;
  founded: Optional<number>;
  students: Optional<number>;
  rating: Optional<number>;
  reviewCount: Optional<number>;
  batches: Optional<{ name?: string; days?: string; time?: string }[]>;
  programmes: Optional<string[]>;
  instructors: Optional<
    { name?: string; rank?: string; note?: string; photo: MaybeImage }[]
  >;
  strengths: Optional<{ title?: string; desc?: string }[]>;
  photos: Optional<
    (RawImage & { label: Optional<string>; alt: Optional<string> })[]
  >;
  achievements: Optional<
    { title?: string; date?: string; details?: string; photo: MaybeImage }[]
  >;
  reviews: Optional<{ name?: string; text?: string }[]>;
  reviewUrl: Optional<string>;
  address: Optional<string>;
  mapUrl: Optional<string>;
  faqs: Optional<{ q?: string; a?: string }[]>;
};

const maybeImage = (i: MaybeImage) => (i?.url ? toImage(i as RawImage) : null);

export async function getBranch(slug: string) {
  "use cache";
  cacheLife(freshness);

  const b = await sanity<RawBranch | null>(branchQuery, { slug });
  if (!b) return null;

  return {
    ...b,
    heroPhoto: maybeImage(b.heroPhoto),
    batches: b.batches ?? [],
    programmes: b.programmes ?? [],
    instructors: (b.instructors ?? []).map((i) => ({
      ...i,
      photo: maybeImage(i.photo),
    })),
    strengths: b.strengths ?? [],
    photos: (b.photos ?? []).map((p) => ({
      label: p.label ?? "",
      alt: p.alt ?? p.label ?? `${b.name} photo`,
      ...toImage(p),
    })),
    achievements: (b.achievements ?? []).map((a) => ({
      ...a,
      photo: maybeImage(a.photo),
    })),
    reviews: b.reviews ?? [],
    faqs: (b.faqs ?? []).flatMap(({ q, a }) => (q && a ? [{ q, a }] : [])),
  };
}

export type BranchDetails = NonNullable<Awaited<ReturnType<typeof getBranch>>>;
