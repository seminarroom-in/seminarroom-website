import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

type Crumb = { label: string; href?: string };

type Props = {
  crumbs: Crumb[];
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  actions?: ReactNode;
};

export function PageHeader({ crumbs, eyebrow, title, description, actions }: Props) {
  return (
    <section className="relative isolate overflow-hidden text-white">
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-br from-brand-950 via-brand-800 to-brand-600"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border border-white/10"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-4 top-10 h-40 w-40 rounded-full border border-accent/25"
      />
      <div className="relative">
        <Breadcrumbs items={crumbs} tone="light" />
        <div className="container-site pb-12 pt-2 md:pb-14">
          {eyebrow ? (
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{eyebrow}</p>
          ) : null}
          <h1
            className={`max-w-3xl font-display text-display-xl font-bold text-white text-balance ${eyebrow ? "mt-3" : "mt-1"}`}
          >
            {title}
          </h1>
          {description ? (
            <div className="mt-3 max-w-2xl text-sm text-white/85 sm:text-base">{description}</div>
          ) : null}
          {actions ? <div className="mt-6 flex flex-wrap gap-3">{actions}</div> : null}
        </div>
      </div>
    </section>
  );
}
