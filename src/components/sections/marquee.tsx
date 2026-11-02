import { arts } from "@/lib/site";

export function Marquee() {
  const items = [...arts, ...arts, ...arts, ...arts];
  return (
    <div className="overflow-hidden border-y bg-card py-4" aria-hidden>
      <div className="flex w-max animate-marquee gap-10 motion-reduce:animate-none">
        {[...items, ...items].map((a, i) => (
          <span
            key={i}
            className="flex items-center gap-10 font-display text-3xl font-extrabold uppercase tracking-widest text-foreground/80"
          >
            {a}
            <span className="text-primary">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
