"use client";

import { Clock, MapPin, Phone } from "lucide-react";
import { Section, SectionHeading } from "@/components/section";
import { Reveal } from "@/components/motion/reveal";
import { CtaLink } from "@/components/cta-link";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { programs, site, waLink } from "@/lib/site";

const field =
  "w-full border border-input bg-background px-3 py-2.5 text-base outline-none transition-colors focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40";

export function Contact() {
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const msg =
      `Hello GAMA, I would like to know more.\n` +
      `Name: ${d.get("name")}\nAge: ${d.get("age")}\n` +
      `Interested in: ${d.get("interest")}\nMessage: ${d.get("message") || "-"}`;
    window.open(waLink(msg), "_blank", "noopener,noreferrer");
  }

  return (
    <Section id="contact">
      <SectionHeading
        eyebrow="Contact"
        title="Start your"
        accent="journey"
        lead="Send your details and we will reply on WhatsApp with batch timings and your trial class date."
      />
      <div className="grid gap-8 lg:grid-cols-2">
        <Reveal x={-20} y={0} className="space-y-6">
          <div className="border bg-card p-6">
            <h3 className="mb-3 flex items-center gap-2 font-display text-2xl font-extrabold uppercase tracking-wide">
              <Phone className="size-5 text-primary" /> Call now
            </h3>
            {site.phones.map((p) => (
              <a
                key={p.tel}
                href={`tel:${p.tel}`}
                className="block py-0.5 text-lg transition-colors hover:text-gold"
              >
                {p.label}
              </a>
            ))}
          </div>

          <div className="border bg-card p-6">
            <h3 className="mb-3 flex items-center gap-2 font-display text-2xl font-extrabold uppercase tracking-wide">
              <MapPin className="size-5 text-primary" /> Address
            </h3>
            <address className="not-italic text-muted-foreground">
              {site.address.lines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
            <CtaLink href={site.address.mapsUrl} external className="mt-5">
              Get directions
            </CtaLink>
          </div>

          <div className="border bg-card p-6">
            <h3 className="mb-3 flex items-center gap-2 font-display text-2xl font-extrabold uppercase tracking-wide">
              <Clock className="size-5 text-primary" /> Opening hours
            </h3>
            <ul className="divide-y text-sm">
              {site.hours.map((h) => (
                <li key={h.day} className="flex justify-between py-2">
                  <span>{h.day}</span>
                  <span
                    className={
                      h.time === "Closed"
                        ? "text-muted-foreground"
                        : "text-gold"
                    }
                  >
                    {h.time}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal x={20} y={0}>
          <form onSubmit={onSubmit} className="grid gap-5 border bg-card p-7">
            <div className="grid gap-2">
              <Label
                htmlFor="name"
                className="text-xs uppercase tracking-wider"
              >
                Student’s name
              </Label>
              <Input
                id="name"
                name="name"
                required
                autoComplete="name"
                className="h-11 rounded-none bg-background"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="age" className="text-xs uppercase tracking-wider">
                Age
              </Label>
              <Input
                id="age"
                name="age"
                required
                inputMode="numeric"
                placeholder="e.g. 10"
                className="h-11 rounded-none bg-background"
              />
            </div>
            <div className="grid gap-2">
              <Label
                htmlFor="interest"
                className="text-xs uppercase tracking-wider"
              >
                Interested in
              </Label>
              <select id="interest" name="interest" className={field}>
                {programs.map((p) => (
                  <option key={p.title}>{p.title}</option>
                ))}
              </select>
            </div>
            <div className="grid gap-2">
              <Label
                htmlFor="message"
                className="text-xs uppercase tracking-wider"
              >
                Message (optional)
              </Label>
              <textarea
                id="message"
                name="message"
                rows={3}
                className={field}
              />
            </div>
            <button
              type="submit"
              className="btn-cut h-12 bg-primary px-8 text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-all hover:-translate-y-0.5 hover:bg-primary/90"
            >
              Send on WhatsApp
            </button>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
