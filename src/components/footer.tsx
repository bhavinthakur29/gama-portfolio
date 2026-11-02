// src/components/footer.tsx
import { Container } from "@/components/section";
import { branches, nav, site } from "@/lib/site";

export async function Footer() {
  "use cache";

  return (
    <footer className="border-t py-12">
      <Container className="grid gap-10 md:grid-cols-3">
        <div>
          <p className="font-display text-3xl font-extrabold tracking-widest">
            {site.short}
            <span className="text-primary">.</span>
          </p>
          <p className="mt-2 max-w-xs text-sm text-muted-foreground">
            {site.tagline}
          </p>
        </div>
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Explore
          </p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {nav.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="transition-colors hover:text-foreground"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Branches
          </p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {branches.map((b) => (
              <li key={b.slug}>
                {b.url !== "#" ? (
                  <a
                    href={b.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-foreground"
                  >
                    {b.name} ({b.short})
                  </a>
                ) : (
                  <span>
                    {b.name} ({b.short})
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </Container>
      <Container className="mt-10 flex flex-col gap-2 border-t pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
        <p>
          Developed by{" "}
          <a
            href="https://teksquad.tech"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-foreground transition-colors hover:text-gold"
          >
            TekSquad
          </a>
        </p>
      </Container>
    </footer>
  );
}
