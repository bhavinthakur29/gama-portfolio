"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { Section, SectionHeading } from "@/components/section";
import { branches, site } from "@/lib/site";

export function Branches() {
  return (
    <Section id="branches" className="border-y bg-card">
      <SectionHeading
        eyebrow="Our branches"
        title="One academy,"
        accent="many dojangs"
        lead="Every GAMA branch follows the same syllabus, values and standards. Find the one nearest you."
      />
      <div className="grid gap-5 md:grid-cols-2">
        {/* flagship */}
        <motion.article
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden border bg-background p-8"
        >
          <span
            aria-hidden
            className="absolute -bottom-6 -right-2 font-display text-[9rem] font-extrabold leading-none opacity-[0.05]"
          >
            {site.short}
          </span>
          <span className="text-xs uppercase tracking-[0.2em] text-gold">
            Main academy
          </span>
          <h3 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-wide">
            {site.name}
          </h3>
          <p className="mt-3 flex items-start gap-2 text-sm text-muted-foreground">
            <MapPin className="mt-0.5 size-4 shrink-0 text-primary" /> Shastri
            Nagar, Jammu
          </p>
          <a
            href="#contact"
            className="mt-6 inline-flex items-center gap-1 text-sm font-semibold uppercase tracking-wider text-gold"
          >
            Contact us <ArrowUpRight className="size-4" />
          </a>
        </motion.article>

        {branches.map((b, i) => {
          const live = b.url !== "#";
          return (
            <motion.article
              key={b.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 * (i + 1) }}
              whileHover={{ y: -4 }}
              className="group relative overflow-hidden border bg-background p-8"
            >
              <span
                aria-hidden
                className="absolute -bottom-6 -right-2 font-display text-[9rem] font-extrabold leading-none text-primary opacity-[0.07]"
              >
                {b.short}
              </span>
              <span className="text-xs uppercase tracking-[0.2em] text-gold">
                Branch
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
              {live ? (
                <a
                  href={b.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-1 text-sm font-semibold uppercase tracking-wider text-gold"
                >
                  Visit {b.short} website
                  <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              ) : (
                <span className="mt-6 inline-block text-sm uppercase tracking-wider text-muted-foreground">
                  Website launching soon
                </span>
              )}
            </motion.article>
          );
        })}
      </div>
    </Section>
  );
}
