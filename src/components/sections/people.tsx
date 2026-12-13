import Image from "next/image";
import Link from "next/link";
import { Section, SectionHeading } from "@/components/section";
import type { Person } from "@/lib/people";

function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

export function People({ people }: { people: Person[] }) {
  if (!people.length) return null;

  return (
    <Section id="people">
      <SectionHeading
        eyebrow="Our people"
        title="Members and"
        accent="instructors"
      />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {people.map((p) => (
          <article key={p.id} className="border bg-card">
            <div className="relative grid aspect-square place-items-center bg-muted">
              {p.photo ? (
                <Image
                  src={p.photo}
                  alt={p.name}
                  fill
                  sizes="(min-width: 768px) 25vw, 50vw"
                  className="object-cover"
                />
              ) : (
                <span
                  aria-hidden
                  className="font-display text-5xl font-extrabold text-muted-foreground"
                >
                  {initials(p.name)}
                </span>
              )}
            </div>
            <div className="space-y-2 p-4">
              <h3 className="break-words font-display text-xl font-extrabold uppercase leading-tight tracking-wide">
                {p.name}
              </h3>
              {p.rank && (
                <p className="text-xs uppercase tracking-[0.2em] text-gold">
                  {p.rank}
                </p>
              )}
              <ul className="flex flex-wrap gap-1.5">
                {p.roles.map((role) => (
                  <li
                    key={role}
                    className="border px-2 py-0.5 text-[11px] uppercase tracking-wider"
                  >
                    {role}
                  </li>
                ))}
              </ul>
              {p.branches.length > 0 && (
                <p className="text-sm text-muted-foreground">
                  Teaches at{" "}
                  {p.branches.map((b, i) => (
                    <span key={b.slug}>
                      {i > 0 && ", "}
                      {b.isMain ? (
                        b.location.split(",")[0]
                      ) : (
                        <Link
                          href={`/${b.slug}`}
                          className="underline underline-offset-4 hover:text-gold"
                        >
                          {b.location.split(",")[0]}
                        </Link>
                      )}
                    </span>
                  ))}
                </p>
              )}
              {p.note && (
                <p className="text-sm text-muted-foreground">{p.note}</p>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
