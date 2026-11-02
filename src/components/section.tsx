import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";

export function Container({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-6xl px-5", className)}
      {...props}
    />
  );
}

export function Section({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={cn("py-20 md:py-28", className)}>
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  accent,
  lead,
}: {
  eyebrow?: string;
  title: string;
  accent?: string;
  lead?: string;
}) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      {eyebrow && (
        <span className="mb-4 inline-block border border-gold px-3 py-1 text-xs uppercase tracking-[0.2em] text-gold">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-5xl font-extrabold uppercase leading-none tracking-wide md:text-6xl">
        {title} {accent && <span className="text-primary">{accent}</span>}
      </h2>
      {lead && <p className="mt-4 max-w-xl text-muted-foreground">{lead}</p>}
    </Reveal>
  );
}
