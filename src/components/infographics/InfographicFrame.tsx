import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Tone = "surface" | "tint" | "brand";

export function InfographicFrame({
  children,
  className,
  tone = "surface",
  grain = false,
}: {
  children: ReactNode;
  className?: string;
  tone?: Tone;
  grain?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-3xl border p-5 shadow-soft sm:p-8",
        tone === "brand" && "border-white/10 bg-brand-900 text-white",
        tone === "tint" && "border-brand-300/40 bg-surface-tint",
        tone === "surface" && "border-border bg-surface",
        grain && "surface-grain",
        className,
      )}
    >
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full border",
          tone === "brand" ? "border-accent/25" : "border-accent/20",
        )}
      />
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute -right-2 -top-2 h-24 w-24 rounded-full border",
          tone === "brand" ? "border-white/10" : "border-brand-300/50",
        )}
      />
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute -bottom-12 -left-8 h-32 w-32 rounded-full",
          tone === "brand" ? "bg-brand-glow" : "bg-brand-100/60",
        )}
      />
      <div className="relative">{children}</div>
    </div>
  );
}
