"use cache";

import { cacheLife } from "next/cache";
import { gallery, type GalleryItem } from "@/lib/site";

type BeholdPost = {
  id: string;
  permalink: string;
  mediaType?: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  mediaUrl?: string;
  thumbnailUrl?: string;
  caption?: string;
  prunedCaption?: string;
  sizes?: {
    medium?: { mediaUrl: string };
    large?: { mediaUrl: string };
  };
};

export async function getGallery(limit = 8): Promise<GalleryItem[]> {
  cacheLife("hours");

  const feedUrl = process.env.BEHOLD_FEED_URL;
  if (!feedUrl) return gallery;

  try {
    const res = await fetch(feedUrl);
    if (!res.ok) return gallery;

    const data = await res.json();
    const posts: BeholdPost[] = Array.isArray(data) ? data : (data.posts ?? []);
    if (!posts.length) return gallery;

    return posts.slice(0, limit).map((post, i) => {
      const rawCaption = (post.prunedCaption ?? post.caption ?? "").trim();
      const firstLine = rawCaption.split("\n")[0]?.trim() || "Life at GAMA";

      // Strip emojis and weird characters to prevent server/client hydration text mismatches
      const cleanText = firstLine
        .replace(
          /([\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD00-\uDDFF])/g,
          "",
        )
        .trim();

      const label =
        cleanText.length > 32
          ? `${cleanText.slice(0, 32).trim()}…`
          : cleanText || "Life at GAMA";

      const src =
        post.sizes?.large?.mediaUrl ??
        post.sizes?.medium?.mediaUrl ??
        (post.mediaType === "VIDEO" ? post.thumbnailUrl : post.mediaUrl);

      return {
        alt: rawCaption.slice(0, 120) || "GAMA Instagram post",
        label,
        src,
        href: post.permalink,
        mediaType: post.mediaType,
        className:
          i === 0 ? "md:col-span-2 md:row-span-2" : "col-span-1 row-span-1",
      };
    });
  } catch {
    return gallery;
  }
}
