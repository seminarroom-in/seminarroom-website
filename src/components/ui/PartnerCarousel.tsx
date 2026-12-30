"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import type { PartnerLogo } from "@/content/partners";
import { IconArrow } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

function chunk<T>(items: readonly T[], size: number) {
  const pages: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    pages.push(items.slice(i, i + size) as T[]);
  }
  return pages;
}

function usePageSize() {
  const [size, setSize] = useState(5);

  useEffect(() => {
    const update = () => {
      if (window.innerWidth >= 1024) setSize(5);
      else if (window.innerWidth >= 640) setSize(3);
      else setSize(4);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return size;
}

export function PartnerCarousel({ logos }: { logos: PartnerLogo[] }) {
  const pageSize = usePageSize();
  const pages = useMemo(() => chunk(logos, pageSize), [logos, pageSize]);
  const [page, setPage] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    setPage(0);
  }, [pageSize]);

  useEffect(() => {
    if (pages.length <= 1) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || paused) return;
    const id = window.setInterval(() => {
      setPage((current) => (current + 1) % pages.length);
    }, 4000);
    return () => window.clearInterval(id);
  }, [pages.length, paused]);

  const go = (next: number) => {
    setPage((next + pages.length) % pages.length);
  };

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-smooth motion-reduce:transition-none"
          style={{ transform: `translateX(-${page * 100}%)` }}
        >
          {pages.map((group, pageIndex) => (
            <ul
              key={pageIndex}
              className={cn(
                "grid w-full shrink-0 gap-3",
                pageSize === 5 && "grid-cols-5",
                pageSize === 3 && "grid-cols-3",
                pageSize === 4 && "grid-cols-2",
              )}
              aria-hidden={pageIndex !== page}
            >
              {group.map((logo) => (
                <li
                  key={logo.name}
                  className="flex min-h-24 items-center justify-center rounded-2xl border border-border bg-surface px-3 py-4 shadow-soft"
                >
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    width={160}
                    height={64}
                    className="h-10 w-auto max-w-full object-contain sm:h-12"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {pages.length > 1 ? (
        <div className="mt-4 flex items-center justify-between gap-3">
          <div className="flex gap-1.5" aria-hidden>
            {pages.map((_, index) => (
              <span
                key={index}
                className={cn(
                  "h-1.5 rounded-full transition-all",
                  index === page ? "w-6 bg-brand-700" : "w-1.5 bg-border-strong",
                )}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-brand-900 shadow-soft hover:border-brand-700/30"
              onClick={() => go(page - 1)}
              aria-label="Previous partners"
            >
              <IconArrow className="h-4 w-4 rotate-180" />
            </button>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-brand-900 shadow-soft hover:border-brand-700/30"
              onClick={() => go(page + 1)}
              aria-label="Next partners"
            >
              <IconArrow className="h-4 w-4" />
            </button>
          </div>
        </div>
      ) : null}
      <p className="sr-only" aria-live="polite">
        Partner set {page + 1} of {pages.length}
      </p>
    </div>
  );
}
