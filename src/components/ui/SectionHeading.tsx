import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  as = "h2",
  className,
}: Props) {
  const Heading = as;
  return (
    <div className={cn(align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl", className)}>
      {eyebrow ? (
        <p
          className={cn(
            "inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-accent",
            align === "center" && "justify-center",
          )}
        >
          <span aria-hidden className="h-px w-6 bg-accent" />
          {eyebrow}
        </p>
      ) : null}
      <Heading
        className={cn(
          "mt-2 font-display font-bold text-brand-900 text-balance",
          as === "h1" ? "text-display-xl" : "text-display-lg",
        )}
      >
        {title}
      </Heading>
      {description ? (
        <p className="mt-2.5 text-sm leading-relaxed text-ink-muted sm:text-base text-pretty">{description}</p>
      ) : null}
    </div>
  );
}
