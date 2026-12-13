import { cacheLife } from "next/cache";

// Members and instructors are edited under "People" in Sanity Studio
const URL_BASE =
  "https://bbbvhf89.apicdn.sanity.io/v2025-02-19/data/query/production";

const query = `*[_type == "person"] | order(coalesce(order, 999) asc, name asc) {
  "id": _id, name, roles, rank, note,
  "photo": photo.asset->url,
  "hotspot": photo.hotspot,
  "branches": branches[]->{ "slug": slug.current, location, isMain }
}`;

type RawPerson = {
  id: string;
  name: string;
  roles: string[] | null;
  rank: string | null;
  note: string | null;
  photo: string | null;
  hotspot: { x: number; y: number } | null;
  branches:
    | ({ slug: string; location: string; isMain: boolean | null } | null)[]
    | null;
};

export async function getPeople() {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 60 * 60 * 24 * 7 });

  const search = new URLSearchParams({ perspective: "published", query });
  const res = await fetch(`${URL_BASE}?${search}`, {
    signal: AbortSignal.timeout(10_000),
  });
  // Failing here keeps the previous version of the page online
  if (!res.ok) throw new Error(`Sanity request failed: ${res.status}`);
  const { result } = (await res.json()) as { result: RawPerson[] };

  return result.map(({ photo, hotspot, ...p }) => ({
    ...p,
    roles: p.roles ?? [],
    branches: (p.branches ?? []).filter((b) => b !== null),
    // A square picture centred on the hotspot chosen in the Studio
    photo: photo
      ? `${photo}?w=600&h=600&fit=crop&crop=focalpoint&fp-x=${hotspot?.x ?? 0.5}&fp-y=${hotspot?.y ?? 0.5}`
      : null,
  }));
}

export type Person = Awaited<ReturnType<typeof getPeople>>[number];
