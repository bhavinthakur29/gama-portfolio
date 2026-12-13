"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Section, SectionHeading } from "@/components/section";
import { cn } from "@/lib/utils";
import type { GalleryPhoto } from "@/lib/content";

export function Gallery({
  photos,
  accent = "GAMA",
}: {
  photos: GalleryPhoto[];
  accent?: string;
}) {
  return (
    <Section id="gallery">
      <SectionHeading eyebrow="Gallery" title="Life at" accent={accent} />
      <div className="grid auto-rows-[180px] grid-cols-2 gap-4 md:auto-rows-[220px] md:grid-cols-4">
        {photos.map((g, i) => (
          <motion.figure
            key={g.src}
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
              i === 0 && "col-span-2 row-span-2",
            )}
          >
            <Image
              src={g.src}
              alt={g.alt}
              fill
              sizes="(min-width: 768px) 33vw, 50vw"
              style={{ objectPosition: g.position }}
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {g.label && (
              <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-black/90 via-black/50 to-transparent px-4 pb-3 pt-12 font-display text-sm font-bold uppercase tracking-[0.15em] text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                {g.label}
              </figcaption>
            )}
          </motion.figure>
        ))}
      </div>
    </Section>
  );
}
