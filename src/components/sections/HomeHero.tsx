import { Button } from "@/components/ui/Button";
import { HomeFilmPlayer } from "@/components/sections/HomeFilmPlayer";
import { impactStats } from "@/content/stats";

const heroStats = impactStats.slice(0, 4);

export function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden text-white">
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-br from-brand-950 via-brand-800 to-brand-600"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full border border-white/10"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-4 top-24 h-44 w-44 rounded-full border border-accent/25"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-accent/10 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-transparent to-canvas"
      />

      <div className="container-site relative py-12 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              This month on Seminarroom
            </p>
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
          <HomeFilmPlayer />
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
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
