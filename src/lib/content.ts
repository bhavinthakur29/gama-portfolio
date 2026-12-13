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

type RawPhoto = {
  label: string;
  alt: string;
  url: string;
  width: number;
  height: number;
  crop: { top: number; bottom: number; left: number; right: number } | null;
  hotspot: { x: number; y: number } | null;
};

// Applies the crop and hotspot chosen in the Studio
function toPhoto({
  label,
  alt,
  url,
  width,
  height,
  crop,
  hotspot,
}: RawPhoto): GalleryPhoto {
  const { top = 0, bottom = 0, left = 0, right = 0 } = crop ?? {};
  const w = 1 - left - right;
  const h = 1 - top - bottom;
  const rect = [left * width, top * height, w * width, h * height]
    .map(Math.round)
    .join(",");
  const percent = (n: number) => Math.round(Math.min(Math.max(n, 0), 1) * 100);

  return {
    label,
    alt,
    src: `${url}?rect=${rect}&w=1600&fit=max`,
    position: `${percent(((hotspot?.x ?? 0.5) - left) / w)}% ${percent(((hotspot?.y ?? 0.5) - top) / h)}%`,
  };
}

export async function getContent() {
  "use cache";
  // Look for changes at most once a minute, keep the last good copy for a week
  cacheLife({ stale: 60, revalidate: 60, expire: 60 * 60 * 24 * 7 });

  const res = await fetch(
    `https://${PROJECT_ID}.apicdn.sanity.io/v2025-02-19/data/query/${DATASET}?perspective=published&query=${encodeURIComponent(query)}`,
    { signal: AbortSignal.timeout(10_000) },
  );
  // Failing here keeps the previous version of the page online
  if (!res.ok) throw new Error(`Sanity request failed: ${res.status}`);

  const { result } = (await res.json()) as {
    result: {
      branches: Branch[];
      gallery: RawPhoto[];
      testimonials: Testimonial[];
    };
  };

  return { ...result, gallery: result.gallery.map(toPhoto) };
}
