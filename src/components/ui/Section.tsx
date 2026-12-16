import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionProps = {
  children: ReactNode;
  className?: string;
  id?: string;
  variant?: "canvas" | "muted" | "surface" | "tint" | "brand";
  size?: "sm" | "md" | "lg";
  containerClassName?: string;
};

const variants = {
  canvas: "bg-canvas",
  muted: "bg-surface-2",
  surface: "bg-surface",
  tint: "bg-gradient-to-b from-accent-soft/50 via-canvas to-canvas",
  brand: "bg-brand-900 text-white",
};

const sizes = {
  sm: "py-12 sm:py-14",
  md: "py-16 sm:py-20",
  lg: "py-20 sm:py-28",
};

export function Section({
  children,
  className,
  id,
  variant = "canvas",
  size = "md",
  containerClassName,
}: SectionProps) {
  return (
    <section id={id} className={cn("relative", sizes[size], variants[variant], className)}>
      <div className={cn("container-site", containerClassName)}>{children}</div>
    </section>
  );
}
