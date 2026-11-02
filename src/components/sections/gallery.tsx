"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ImageIcon, Play, Layers } from "lucide-react";
import { Section, SectionHeading } from "@/components/section";
import { cn } from "@/lib/utils";
import { gallery, type GalleryItem } from "@/lib/site";

export function Gallery({ items = gallery }: { items?: GalleryItem[] }) {
  return (
    <Section id="gallery">
      <SectionHeading eyebrow="Gallery" title="Life at" accent="GAMA" />
      <div className="grid auto-rows-[180px] grid-cols-2 gap-4 md:auto-rows-[220px] md:grid-cols-4">
        {items.map((g, i) => {
          const Wrapper = g.href ? "a" : "div";
          const isVideo = g.mediaType === "VIDEO";
          const isCarousel = g.mediaType === "CAROUSEL_ALBUM";

          return (
            <motion.figure
              key={g.href ?? `${g.label}-${i}`}
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.6,
                delay: (i % 4) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={cn(
                "group relative overflow-hidden rounded-md border bg-card shadow-sm",
                g.className,
              )}
            >
              <Wrapper
                {...(g.href
                  ? {
                      href: g.href,
                      target: "_blank",
                      rel: "noopener noreferrer",
                    }
                  : {})}
                className="block size-full"
              >
                {g.src ? (
                  <Image
                    src={g.src}
                    alt={g.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/20 via-card to-background">
                    <ImageIcon className="size-8 text-muted-foreground/50" />
                  </div>
                )}

                {/* Media Type Badge (Video / Carousel) */}
                {isVideo && (
                  <span className="absolute left-3 top-3 z-10 rounded-full bg-black/60 p-2 text-white backdrop-blur-sm">
                    <Play className="size-3.5 fill-white" />
                  </span>
                )}
                {isCarousel && (
                  <span className="absolute left-3 top-3 z-10 rounded-full bg-black/60 p-2 text-white backdrop-blur-sm">
                    <Layers className="size-3.5" />
                  </span>
                )}

                {/* Instagram External Link Icon on Hover */}
                {g.href && (
                  <span className="absolute right-3 top-3 z-10 rounded-full bg-black/60 p-2 text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                    <svg
                      className="size-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </svg>
                  </span>
                )}

                {/* Caption Overlay */}
                <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-black/90 via-black/50 to-transparent px-4 pb-3 pt-12 font-display text-sm font-bold uppercase tracking-[0.15em] text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  {g.label}
                </figcaption>
              </Wrapper>
            </motion.figure>
          );
        })}
      </div>
    </Section>
  );
}
