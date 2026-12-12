import type { MetadataRoute } from "next";
import { branches, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = branches
    .filter((b) => b.url.startsWith("/"))
    .map((b) => ({ url: `${site.url}${b.url}` }));
  return [{ url: site.url }, ...paths];
}
