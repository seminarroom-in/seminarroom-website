import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type CardProps = {
  children: ReactNode;
  className?: string;
  id?: string;
  variant?: "default" | "elevated" | "outline" | "ghost" | "accent";
  as?: "div" | "article" | "section" | "li";
  interactive?: boolean;
};

const variants = {
  default: "border border-border bg-surface shadow-soft",
  elevated: "border border-border bg-surface shadow-card",
  outline: "border border-border bg-transparent",
  ghost: "border border-transparent bg-surface-2/80",
  accent:
    "border border-accent/25 bg-gradient-to-br from-accent-soft/80 via-surface to-surface shadow-soft",
};

export function Card({
  children,
  className,
  id,
  variant = "default",
  as: Tag = "div",
  interactive = false,
}: CardProps) {
  return (
    <Tag
      id={id}
      className={cn(
        "relative rounded-2xl p-5 sm:p-6",
        variants[variant],
        interactive &&
          "group transition-all duration-300 ease-smooth hover:-translate-y-1 hover:border-brand-700/20 hover:shadow-elevated",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
