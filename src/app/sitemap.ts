import type { MetadataRoute } from "next";
import { getContent } from "@/lib/content";
import { site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { branches } = await getContent();
  const paths = branches
    .filter((b) => !b.isMain)
    .map((b) => ({ url: `${site.url}/${b.slug}` }));
  return [{ url: site.url }, ...paths];
}
