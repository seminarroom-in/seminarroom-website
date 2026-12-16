import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type BadgeProps = {
  children: ReactNode;
  variant?: "default" | "accent" | "brand" | "outline" | "muted";
  size?: "sm" | "md";
  className?: string;
};

const variants = {
  default: "border border-border bg-surface text-ink",
  accent: "border border-accent/30 bg-accent-soft text-brand-900",
  brand: "border border-brand-700/20 bg-brand-100 text-brand-700",
  outline: "border border-border bg-transparent text-ink-muted",
  muted: "border border-transparent bg-surface-2 text-ink-muted",
};

const sizes = {
  sm: "px-2.5 py-0.5 text-[11px]",
  md: "px-3 py-1 text-xs",
};

export function Badge({ children, variant = "default", size = "md", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full font-semibold uppercase tracking-[0.14em]",
        variants[variant],
        sizes[size],
        className,
      )}
    >
      {children}
    </span>
  );
}
