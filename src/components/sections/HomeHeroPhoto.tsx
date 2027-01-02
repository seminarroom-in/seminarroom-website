import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { impactStats } from "@/content/stats";

const heroStats = impactStats.slice(0, 4);

/**
 * Parked photo hero. Swap `HomeHero` for this component in `src/app/page.tsx`
 * when the client asks to restore the previous banner.
 */
export function HomeHeroPhoto() {
  return (
    <section className="relative isolate overflow-hidden text-white">
      <Image
        src="/images/hero/hero.webp"
        alt="Students and industry professionals in a Seminarroom learning session"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-brand-900/70 via-brand-900/45 to-brand-900/20" />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-canvas"
      />

      <div className="container-site relative flex min-h-[68vh] flex-col justify-end py-16 md:min-h-[72vh] md:py-20">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Seminarroom</p>
          <h1 className="mt-3 font-display text-display-lg font-bold text-white text-balance md:text-display-xl">
            Industry into every classroom
          </h1>
          <p className="mt-3 max-w-md text-sm text-white/85 md:text-base">
            Programs that prepare freshers for the workplace.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/contact?type=institution" variant="primary" showArrow>
              Partner With Us
            </Button>
            <Button href="/programs" variant="light">
              Explore Programs
            </Button>
          </div>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {heroStats.map((stat) => (
            <li
              key={stat.label}
              className="rounded-2xl border border-white/15 bg-white/10 px-3 py-3 backdrop-blur-sm"
            >
              <p className="font-display text-lg font-bold text-white md:text-xl">{stat.value}</p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/70">
                {stat.label}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
