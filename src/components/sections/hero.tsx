"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown, MessageCircle } from "lucide-react";
import { Container } from "@/components/section";
import { CtaLink } from "@/components/cta-link";
import { belts, site, waLink } from "@/lib/site";

const lines = ["Train hard.", "Stand tall."];
const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const kanjiY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative isolate overflow-hidden pb-24 pt-20 md:pt-28"
    >
      {/* backdrop */}
      <div className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" />
      <motion.div
        aria-hidden
        className="absolute -right-40 -top-40 -z-10 size-[560px] rounded-full bg-primary/30 blur-[130px]"
        animate={{ scale: [1, 1.15, 1], x: [0, -40, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute -bottom-32 -left-32 -z-10 size-[380px] rounded-full bg-gold/20 blur-[120px]"
        animate={{ scale: [1, 1.2, 1], y: [0, -30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.span
        aria-hidden
        style={{ y: kanjiY }}
        className="pointer-events-none absolute -right-2 top-10 -z-10 select-none text-[min(34vw,320px)] font-extrabold leading-none opacity-[0.045]"
      >
        跆拳道
      </motion.span>

      <Container>
        <motion.div style={{ y: contentY, opacity: fade }}>
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="mb-6 inline-block border border-gold px-3 py-1 text-xs uppercase tracking-[0.2em] text-gold"
          >
            {site.name}
          </motion.span>

          <h1 className="font-display text-[clamp(3.5rem,12vw,8.5rem)] font-extrabold uppercase leading-[0.9] tracking-wide">
            {lines.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-2">
                <motion.span
                  className={`block ${i === 1 ? "text-primary" : ""}`}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.2 + i * 0.15, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
            <span className="sr-only"> – {site.tagline}</span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7, ease }}
            className="mt-7 max-w-xl text-lg text-muted-foreground md:text-xl"
          >
            {site.tagline}. Self defense, fitness and sport with skilled
            instructors, in a safe and disciplined environment. All ages,
            beginners welcome.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.85, ease }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <CtaLink
              href={waLink("Hello GAMA, I want to join a free trial class.")}
              external
            >
              <MessageCircle className="mr-2 size-4" /> Join a free trial
            </CtaLink>
            <CtaLink href="#contact" variant="ink">
              Contact
            </CtaLink>
          </motion.div>

          {/* belt strip */}
          <div className="mt-14 max-w-md" aria-hidden>
            <div className="flex h-3.5">
              {belts.map((c, i) => (
                <motion.span
                  key={c}
                  className="flex-1 origin-left"
                  style={{ background: c }}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.5, delay: 1.1 + i * 0.1, ease }}
                />
              ))}
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              White to black: every belt is earned.
            </p>
          </div>
        </motion.div>
      </Container>

      <motion.div
        aria-hidden
        className="absolute bottom-4 left-1/2 -translate-x-1/2 text-muted-foreground"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      >
        <ChevronDown className="size-6" />
      </motion.div>
    </section>
  );
}
