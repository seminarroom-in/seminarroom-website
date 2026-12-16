import Link from "next/link";
import { IconArrow } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

type Spoke = {
  shortName: string;
  name: string;
  summary: string;
  href: string;
};

export function ProgramOrbit({
  programs,
  hubLabel = "Seminarroom",
  hubCaption = "Three flagship pathways",
}: {
  programs: readonly Spoke[];
  hubLabel?: string;
  hubCaption?: string;
}) {
  return (
    <div>
      <HubMark label={hubLabel} caption={hubCaption} className="mx-auto" />

      {/* Mobile / tablet: vertical spine */}
      <ol className="relative mt-8 space-y-3 border-l-2 border-accent/40 pl-6 lg:hidden">
        {programs.map((program) => (
          <li key={program.href} className="relative">
            <span
              aria-hidden
              className="absolute -left-[1.9rem] top-5 h-3 w-3 rounded-full border-2 border-accent bg-surface"
            />
            <SpokeCard program={program} />
          </li>
        ))}
      </ol>

      {/* Desktop: hub above, three equal spokes */}
      <div className="relative mt-10 hidden lg:block">
        <svg
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 h-10 w-[72%] max-w-3xl -translate-x-1/2"
          viewBox="0 0 100 20"
          preserveAspectRatio="none"
        >
          <line x1="50" y1="0" x2="16" y2="18" className="stroke-accent/50" strokeWidth="0.8" />
          <line x1="50" y1="0" x2="50" y2="18" className="stroke-accent/50" strokeWidth="0.8" />
          <line x1="50" y1="0" x2="84" y2="18" className="stroke-accent/50" strokeWidth="0.8" />
        </svg>
        <ul className="grid grid-cols-3 gap-5 pt-10">
          {programs.map((program) => (
            <li key={program.href}>
              <SpokeCard program={program} className="max-w-none" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function HubMark({
  label,
  caption,
  className,
}: {
  label: string;
  caption: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative flex h-36 w-36 flex-col items-center justify-center rounded-full bg-brand-900 p-4 text-center text-white shadow-elevated",
        className,
      )}
    >
      <span aria-hidden className="absolute inset-2.5 rounded-full border border-white/10" />
      <span aria-hidden className="absolute inset-6 rounded-full border border-accent/35" />
      <span
        aria-hidden
        className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent"
      />
      <p className="relative font-display text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
        {label}
      </p>
      <p className="relative mt-1 max-w-[7.5rem] text-[10px] font-medium leading-snug text-white/75">
        {caption}
      </p>
    </div>
  );
}

function SpokeCard({ program, className }: { program: Spoke; className?: string }) {
  return (
    <Link
      href={program.href}
      className={cn(
        "group relative flex h-full w-full items-start gap-3 rounded-2xl border border-border bg-surface p-4 no-underline shadow-soft transition-all duration-300 ease-smooth hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-card",
        className,
      )}
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-900 font-display text-[10px] font-bold leading-none text-accent">
        {program.shortName === "AI Training" ? "AI" : program.shortName.slice(0, 3)}
      </span>
      <span>
        <span className="block font-display text-sm font-semibold text-brand-900">{program.name}</span>
        <span className="mt-0.5 block text-sm leading-snug text-ink-muted">{program.summary}</span>
        <span className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-brand-700">
          Learn more
          <IconArrow className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </span>
      </span>
    </Link>
  );
}
