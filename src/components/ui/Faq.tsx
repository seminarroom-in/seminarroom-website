"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { IconChevron } from "@/components/ui/icons";

export type FaqItem = { q: string; a: string };

export function Faq({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const isOpen = open === index;
        return (
          <div key={item.q} className="overflow-hidden rounded-2xl border border-border bg-surface shadow-soft">
            <button
              type="button"
              className="flex w-full items-center gap-4 px-5 py-4 text-left"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : index)}
            >
              <span className="font-display text-sm font-bold text-accent">0{index + 1}</span>
              <span className="flex-1 font-semibold text-brand-900">{item.q}</span>
              <IconChevron className={cn("h-4 w-4 text-ink-muted transition", isOpen && "rotate-180")} />
            </button>
            <div
              className={cn(
                "grid transition-[grid-template-rows] duration-300 ease-smooth",
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 text-ink-muted text-pretty">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
