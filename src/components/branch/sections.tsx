import Image from "next/image";
import { Clock, MapPin, MessageCircle, Phone, Quote } from "lucide-react";
import { Container, Section, SectionHeading } from "@/components/section";
import { CtaLink } from "@/components/cta-link";
import { EnquiryForm } from "@/components/branch/enquiry-form";
import type { BranchDetails, Photo } from "@/lib/content";
import { toDialNumber } from "@/lib/phone";

// Every section returns nothing when its content is empty in the Studio

const card = "border bg-background p-6";
const cardTitle =
  "font-display text-2xl font-extrabold uppercase tracking-wide";
const grid = "grid gap-5 sm:grid-cols-2 lg:grid-cols-3";

const programmeInfo: Record<string, string> = {
  "Taekwon-Do":
    "Kicks, patterns, sparring and belt grading, with preparation for tournaments.",
  "Tang Soo Do":
    "A traditional Korean art with strong stances, strikes and discipline.",
  Kalaripayattu:
    "Ancient Indian martial art with weapons, fluid movement and flexibility.",
  "Self Defense":
    "Practical techniques to stay safe, especially valuable for girls and women.",
  "Ju-Jitsu": "Grappling, joint locks, throws and ground fighting.",
  Fitness:
    "Strength, flexibility, stamina and balance, built through every session.",
  Competition: "Coaching for district, state and national events.",
  "Belt grading": "Clear levels from white to black belt, with certificates.",
};

function Cover({
  photo,
  alt,
  className,
}: {
  photo: Photo;
  alt: string;
  className: string;
}) {
  return (
    <div className={`relative ${className}`}>
      <Image
        src={photo.src}
        alt={alt}
        fill
        sizes="(min-width: 768px) 50vw, 100vw"
        style={{ objectPosition: photo.position }}
        className="object-cover"
      />
    </div>
  );
}

export function Banner({ branch }: { branch: BranchDetails }) {
  const number = toDialNumber(branch.phone);

  return (
    <header className="py-16 md:py-24">
      <Container
        className={
          branch.heroPhoto ? "grid items-center gap-10 md:grid-cols-2" : ""
        }
      >
        <div>
          <span className="inline-block border border-gold px-3 py-1 text-xs uppercase tracking-[0.2em] text-gold">
            {branch.location}
          </span>
          <h1 className="mt-5 font-display text-5xl font-extrabold uppercase leading-none tracking-wide md:text-7xl">
            {branch.name}
          </h1>
          {(branch.intro || branch.blurb) && (
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              {branch.intro || branch.blurb}
            </p>
          )}
          {number && (
            <div className="mt-8 flex flex-wrap gap-4">
              <CtaLink href="#visit">Ask about a trial class</CtaLink>
              <CtaLink href={`tel:+${number}`} variant="ink">
                <Phone className="mr-2 size-4" /> Call
              </CtaLink>
            </div>
          )}
        </div>
        {branch.heroPhoto && (
          <Cover
            photo={branch.heroPhoto}
            alt={branch.name}
            className="aspect-[4/3] border"
          />
        )}
      </Container>
    </header>
  );
}

export function QuickFacts({ branch }: { branch: BranchDetails }) {
  const facts = [
    branch.founded
      ? { value: `${branch.founded}`, label: "Training since" }
      : null,
    branch.students
      ? { value: `${branch.students}+`, label: "Students" }
      : null,
    branch.rating
      ? {
          value: `${branch.rating}★`,
          label: branch.reviewCount
            ? `from ${branch.reviewCount} Google reviews`
            : "Google rating",
        }
      : null,
  ].filter((f) => f !== null);

  if (!facts.length) return null;

  return (
    <section className="border-y py-10">
      <Container className="flex flex-wrap justify-around gap-8 text-center">
        {facts.map((f) => (
          <div key={f.label}>
            <p className="font-display text-5xl font-extrabold text-primary">
              {f.value}
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {f.label}
            </p>
          </div>
        ))}
      </Container>
    </section>
  );
}

export function Timings({ batches }: { batches: BranchDetails["batches"] }) {
  if (!batches.length) return null;

  return (
    <Section id="timings">
      <SectionHeading eyebrow="Timings" title="Class" accent="batches" />
      <div className={grid}>
        {batches.map((b, i) => (
          <div key={i} className={card}>
            <h3 className={cardTitle}>{b.name}</h3>
            {b.days && <p className="mt-2 text-muted-foreground">{b.days}</p>}
            {b.time && (
              <p className="mt-2 flex items-center gap-2 text-gold">
                <Clock className="size-4" /> {b.time}
              </p>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}

export function BranchProgrammes({ programmes }: { programmes: string[] }) {
  if (!programmes.length) return null;

  return (
    <Section id="programs">
      <SectionHeading
        eyebrow="Programmes"
        title="What you will"
        accent="learn"
      />
      <div className={grid}>
        {programmes.map((p) => (
          <div key={p} className={card}>
            <h3 className={cardTitle}>{p}</h3>
            <p className="mt-2 text-muted-foreground">{programmeInfo[p]}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Instructors({
  instructors,
}: {
  instructors: BranchDetails["instructors"];
}) {
  if (!instructors.length) return null;

  return (
    <Section id="instructors">
      <SectionHeading
        eyebrow="Instructors"
        title="Meet your"
        accent="teachers"
      />
      <div className={grid}>
        {instructors.map((t, i) => (
          <div key={i} className="border bg-background">
            {t.photo && (
              <Cover
                photo={t.photo}
                alt={t.name ?? "Instructor"}
                className="aspect-square"
              />
            )}
            <div className="p-6">
              <h3 className={cardTitle}>{t.name}</h3>
              {t.rank && (
                <p className="text-xs uppercase tracking-[0.2em] text-gold">
                  {t.rank}
                </p>
              )}
              {t.note && <p className="mt-3 text-muted-foreground">{t.note}</p>}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Strengths({
  strengths,
}: {
  strengths: BranchDetails["strengths"];
}) {
  if (!strengths.length) return null;

  return (
    <Section id="why-us">
      <SectionHeading
        eyebrow="Why us"
        title="Why families"
        accent="choose us"
      />
      <div className="grid gap-5 sm:grid-cols-2">
        {strengths.map((s, i) => (
          <div key={i} className={card}>
            <h3 className={cardTitle}>{s.title}</h3>
            {s.desc && <p className="mt-2 text-muted-foreground">{s.desc}</p>}
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Achievements({
  achievements,
}: {
  achievements: BranchDetails["achievements"];
}) {
  if (!achievements.length) return null;

  return (
    <Section id="achievements">
      <SectionHeading eyebrow="News" title="Recent" accent="achievements" />
      <div className={grid}>
        {achievements.map((a, i) => (
          <article key={i} className="border bg-background">
            {a.photo && (
              <Cover
                photo={a.photo}
                alt={a.title ?? "Achievement"}
                className="aspect-video"
              />
            )}
            <div className="p-6">
              {a.date && (
                <p className="text-xs uppercase tracking-[0.2em] text-gold">
                  {new Date(a.date).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                    timeZone: "UTC",
                  })}
                </p>
              )}
              <h3 className={`mt-1 ${cardTitle}`}>{a.title}</h3>
              {a.details && (
                <p className="mt-2 text-muted-foreground">{a.details}</p>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

export function Reviews({ branch }: { branch: BranchDetails }) {
  if (!branch.reviews.length) return null;

  return (
    <Section id="testimonials">
      <SectionHeading eyebrow="Reviews" title="Loved by" accent="students" />
      <div className={grid}>
        {branch.reviews.map((r, i) => (
          <blockquote key={i} className="border bg-background p-7">
            <Quote className="size-8 text-primary/30" />
            <p className="mt-4">{r.text}</p>
            <cite className="mt-5 block text-sm not-italic text-muted-foreground">
              {r.name}
            </cite>
          </blockquote>
        ))}
      </div>
      {branch.reviewUrl && (
        <CtaLink href={branch.reviewUrl} external className="mt-10">
          Google reviews
        </CtaLink>
      )}
    </Section>
  );
}

export function Visit({ branch }: { branch: BranchDetails }) {
  const phone = toDialNumber(branch.phone);
  const whatsapp = toDialNumber(branch.whatsapp || branch.phone);

  return (
    <Section id="visit">
      <SectionHeading eyebrow="Visit us" title="Start your" accent="journey" />
      <div className="grid gap-8 lg:grid-cols-2">
        <div className={`${card} space-y-4`}>
          <p className="flex gap-3 whitespace-pre-line">
            <MapPin className="mt-1 size-5 shrink-0 text-primary" />
            {branch.address || branch.location}
          </p>
          {phone && (
            <a href={`tel:+${phone}`} className="flex gap-3 hover:text-gold">
              <Phone className="mt-1 size-5 text-primary" /> {branch.phone}
            </a>
          )}
          {whatsapp && (
            <a
              href={`https://wa.me/${whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex gap-3 hover:text-gold"
            >
              <MessageCircle className="mt-1 size-5 text-primary" /> WhatsApp
            </a>
          )}
          {branch.mapUrl && (
            <CtaLink href={branch.mapUrl} external>
              Get directions
            </CtaLink>
          )}
        </div>
        {whatsapp && (
          <EnquiryForm
            branchName={branch.name}
            number={whatsapp}
            programmes={branch.programmes}
          />
        )}
      </div>
    </Section>
  );
}
