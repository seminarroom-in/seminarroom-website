"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

const items = [
  { id: "internships", label: "Internships" },
  { id: "student-voices", label: "Student voices" },
  { id: "faculty-voices", label: "Faculty voices" },
] as const;

export function StoryJumpNav({ tone = "hero" }: { tone?: "hero" | "bar" }) {
  const [active, setActive] = useState<string>(items[0].id);

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-30% 0px -50% 0px", threshold: [0.15, 0.4, 0.7] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="Success story sections">
      <ul
        className={cn(
          "flex flex-wrap gap-2",
          tone === "bar" && "justify-center sm:justify-start",
        )}
      >
        {items.map((item) => {
          const isActive = active === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={cn(
                  "inline-flex rounded-full px-4 py-2 text-sm font-semibold no-underline transition-all duration-300 ease-smooth",
                  tone === "hero" &&
                    (isActive
                      ? "bg-accent text-ink shadow-accent"
                      : "border border-white/20 bg-white/10 text-white hover:bg-white/20"),
                  tone === "bar" &&
                    (isActive
                      ? "bg-brand-800 text-white shadow-soft"
                      : "border border-border bg-surface text-brand-900 hover:border-brand-700/30"),
                )}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
