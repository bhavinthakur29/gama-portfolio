import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Props = {
  href: string;
  variant?: "primary" | "ink";
  external?: boolean;
  className?: string;
  children: React.ReactNode;
};

export function CtaLink({
  href,
  variant = "primary",
  external,
  className,
  children,
}: Props) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        buttonVariants({ size: "lg" }),
        "btn-cut h-12 rounded-none px-8 text-sm font-semibold uppercase tracking-wider transition-all hover:-translate-y-0.5",
        variant === "primary"
          ? "bg-primary text-primary-foreground hover:bg-primary/90"
          : "bg-foreground text-background hover:bg-foreground/90",
        className,
      )}
    >
      {children}
    </a>
  );
}
