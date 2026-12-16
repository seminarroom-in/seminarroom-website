"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

type Layer = {
  title: string;
  description: string;
};

export function EcosystemStack({
  items,
  caption,
}: {
  items: readonly Layer[];
  caption?: string;
}) {
  const [active, setActive] = useState(0);
  const current = items[active];
  const widths = ["w-[72%]", "w-[86%]", "w-full"];

  return (
    <div>
      <div className="flex flex-col items-center gap-2">
        {items.map((item, index) => {
          const selected = index === active;
          const width = widths[Math.min(index, widths.length - 1)];
          return (
            <button
              key={item.title}
              type="button"
              onClick={() => setActive(index)}
              aria-pressed={selected}
              className={cn(
                "flex min-h-14 w-full items-center gap-4 rounded-xl border px-5 py-4 text-left transition-all duration-300 ease-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
                width,
                selected
                  ? "border-accent bg-brand-900 text-white shadow-accent"
                  : "border-border bg-surface text-brand-900 hover:border-accent/40",
              )}
            >
              <span
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-display text-xs font-bold",
                  selected ? "bg-accent text-ink" : "bg-accent-soft text-brand-900",
                )}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0">
                <span className="block font-display text-sm font-semibold sm:text-base">{item.title}</span>
                <span
                  className={cn(
                    "mt-0.5 hidden text-sm leading-snug sm:block",
                    selected ? "text-white/75" : "text-ink-muted",
                  )}
                >
                  {item.description}
                </span>
              </span>
            </button>
          );
        })}
      </div>
      {current ? (
        <p className="mt-5 text-center text-sm leading-relaxed text-ink-muted sm:hidden">
          {current.description}
        </p>
      ) : null}
      {caption ? (
        <p className="mt-4 text-center text-xs font-medium uppercase tracking-[0.14em] text-ink-soft">
          {caption}
        </p>
      ) : null}
    </div>
  );
}
