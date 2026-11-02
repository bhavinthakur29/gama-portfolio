"use client";

import { Check } from "lucide-react";
import { Section, SectionHeading } from "@/components/section";
import { Reveal } from "@/components/motion/reveal";
import { Counter } from "@/components/motion/counter";
import { reasons, stats } from "@/lib/site";

export function WhyUs() {
  return (
    <Section id="why-us" className="border-y bg-card">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Why us"
            title="Why families"
            accent="choose GAMA"
          />
          <div className="space-y-6">
            {reasons.map((r, i) => (
              <Reveal
                key={r.title}
                delay={i * 0.08}
                x={-20}
                y={0}
                className="flex gap-4 border-l-2 border-primary pl-5"
              >
                <Check className="mt-1 size-5 shrink-0 text-gold" />
                <div>
                  <h3 className="font-display text-2xl font-extrabold uppercase tracking-wide">
                    {r.title}
                  </h3>
                  <p className="text-muted-foreground">{r.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-px border bg-border">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1} className="bg-background p-8">
              <div className="font-display text-6xl font-extrabold leading-none text-gold md:text-7xl">
                <Counter to={s.value} suffix={s.suffix} />
              </div>
              <p className="mt-3 text-sm uppercase tracking-wider text-muted-foreground">
                {s.label}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
