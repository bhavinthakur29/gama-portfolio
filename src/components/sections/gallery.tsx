"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ImageIcon } from "lucide-react";
import { Section, SectionHeading } from "@/components/section";
import { cn } from "@/lib/utils";
import { gallery } from "@/lib/site";

export function Gallery() {
  return (
    <Section id="gallery">
      <SectionHeading eyebrow="Gallery" title="Life at" accent="GAMA" />
      <div className="grid auto-rows-[150px] grid-cols-2 gap-3 md:auto-rows-[200px] md:grid-cols-4">
        {gallery.map((g, i) => (
          <motion.figure
            key={g.label}
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{
              duration: 0.6,
              delay: (i % 4) * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={cn(
              "group relative overflow-hidden border bg-card",
              g.className,
            )}
          >
            {g.src ? (
              <Image
                src={g.src}
                alt={g.alt}
                fill
                sizes="(min-width: 768px) 33vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/20 via-card to-background">
                <ImageIcon className="size-8 text-muted-foreground/50" />
              </div>
            )}
            <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-black/85 to-transparent px-4 pb-3 pt-10 font-display text-sm font-bold uppercase tracking-[0.15em] text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              {g.label}
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </Section>
  );
}
