"use client";

import { motion } from "framer-motion";
import { Section, SectionHeading } from "@/components/section";
import { programs } from "@/lib/site";

export function Programs() {
  return (
    <Section id="programs">
      <SectionHeading
        eyebrow="Programs"
        title="What you will"
        accent="learn"
        lead="Real skills, real confidence. Every class builds the body, the mind and the character."
      />
      <div className="grid gap-px border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {programs.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{
              duration: 0.6,
              delay: (i % 3) * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ y: -4 }}
            className="group relative overflow-hidden bg-card p-8"
          >
            <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100" />
            <div className="flex items-center justify-between">
              <span className="font-display text-sm font-extrabold tracking-[0.25em] text-primary">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p.icon className="size-6 text-muted-foreground transition-colors group-hover:text-gold" />
            </div>
            <h3 className="mb-2 mt-5 font-display text-3xl font-extrabold uppercase tracking-wide">
              {p.title}
            </h3>
            <p className="text-muted-foreground">{p.desc}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
