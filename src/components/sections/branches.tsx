"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { Section, SectionHeading } from "@/components/section";
import type { Branch } from "@/lib/content";

export function Branches({ branches }: { branches: Branch[] }) {
  return (
    <Section id="branches" className="border-y bg-card">
      <SectionHeading
        eyebrow="Our branches"
        title="One academy,"
        accent="many dojangs"
        lead="Every GAMA branch follows the same syllabus, values and standards. Find the one nearest you."
      />
      <div className="grid gap-5 md:grid-cols-2">
        {branches.map((b, i) => (
          <motion.article
            key={b.slug}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 * i }}
            whileHover={{ y: -4 }}
            className="group relative overflow-hidden border bg-background p-8"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute -bottom-6 -right-2 font-display text-[9rem] font-extrabold leading-none text-primary opacity-[0.07]"
            >
              {b.short}
            </span>
            <span className="text-xs uppercase tracking-[0.2em] text-gold">
              {b.isMain ? "Main academy" : "Branch"}
            </span>
            <h3 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-wide">
              {b.name}
            </h3>
            <p className="mt-3 flex items-start gap-2 text-sm text-muted-foreground">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />{" "}
              {b.location}
            </p>
            {b.phone && (
              <p className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="size-4 text-primary" /> {b.phone}
              </p>
            )}
            <p className="mt-4 max-w-md text-muted-foreground">{b.blurb}</p>
            {!b.isMain && (
              <Link
                href={`/${b.slug}`}
                className="mt-6 inline-flex items-center gap-1 text-sm font-semibold uppercase tracking-wider text-gold"
              >
                View branch page{" "}
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            )}
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
