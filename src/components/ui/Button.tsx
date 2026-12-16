"use client";

import Link from "next/link";
import type { MouseEventHandler, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { IconArrow } from "@/components/ui/icons";

type ButtonVariant = "primary" | "secondary" | "tertiary" | "light";
type ButtonSize = "sm" | "md" | "lg";

type BaseProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  showArrow?: boolean;
};

type ButtonAsLinkProps = BaseProps & {
  href: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  type?: never;
  disabled?: never;
};

type ButtonAsButtonProps = BaseProps & {
  href?: never;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
};

type ButtonProps = ButtonAsLinkProps | ButtonAsButtonProps;

const base =
  "group relative inline-flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full font-semibold transition-all duration-300 ease-smooth select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-ink shadow-accent hover:bg-white hover:-translate-y-0.5 hover:shadow-elevated active:translate-y-0",
  secondary:
    "border border-brand-700/25 bg-surface text-brand-900 hover:border-brand-700/40 hover:bg-brand-100 hover:-translate-y-0.5",
  tertiary: "bg-transparent px-0 text-brand-700 hover:text-brand-900",
  light:
    "border border-white/25 bg-white/10 text-white backdrop-blur hover:border-white/40 hover:bg-white/20 hover:-translate-y-0.5",
};

const sizes: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-xs",
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

export function Button(props: ButtonProps) {
  const variant: ButtonVariant = props.variant ?? "primary";
  const size: ButtonSize = props.size ?? "md";
  const showArrow = props.showArrow ?? false;
  const className = cn(
    base,
    variants[variant],
    variant === "tertiary" ? "min-h-0" : sizes[size],
    props.className,
  );

  const content = (
    <>
      {props.children}
      {showArrow ? (
        <IconArrow className="h-4 w-4 transition-transform duration-300 ease-smooth group-hover:translate-x-0.5" />
      ) : null}
    </>
  );

  if ("href" in props && props.href) {
    const { href, onClick } = props;
    return (
      <Link href={href} onClick={onClick} className={className}>
        {content}
      </Link>
    );
  }

  const { type, disabled, onClick } = props as ButtonAsButtonProps;
  return (
    <button type={type ?? "button"} onClick={onClick} disabled={disabled} className={className}>
      {content}
    </button>
  );
}
