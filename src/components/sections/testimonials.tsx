"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { Section, SectionHeading } from "@/components/section";
import { CtaLink } from "@/components/cta-link";
import { site } from "@/lib/site";
import type { Testimonial } from "@/lib/content";

export function Testimonials({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  return (
    <Section id="testimonials">
      <SectionHeading
        eyebrow="Testimonials"
        title="Loved by"
        accent="students and parents"
      />
      <div className="grid gap-5 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <motion.blockquote
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{
              duration: 0.6,
              delay: i * 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ y: -6 }}
            className="relative border bg-card p-7"
          >
            <Quote className="absolute right-5 top-5 size-8 text-primary/20" />
            <div className="flex gap-0.5" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, s) => (
                <Star key={s} className="size-4 fill-gold text-gold" />
              ))}
            </div>
            <p className="mt-4">{t.text}</p>
            <cite className="mt-5 block text-sm not-italic text-muted-foreground">
              {t.name}
            </cite>
          </motion.blockquote>
        ))}
      </div>
      <div className="mt-10 flex flex-wrap gap-4">
        <CtaLink href={site.address.reviewUrl} external>
          Write a review
        </CtaLink>
        <CtaLink href={site.address.moreReviewsUrl} external variant="ink">
          More reviews
        </CtaLink>
      </div>
    </Section>
  );
}
