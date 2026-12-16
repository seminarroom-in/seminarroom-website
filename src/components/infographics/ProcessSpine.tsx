import { cn } from "@/lib/cn";

type Step = {
  step?: string;
  title: string;
  body: string;
};

export function ProcessSpine({
  steps,
  className,
}: {
  steps: readonly Step[];
  className?: string;
}) {
  return (
    <ol
      className={cn(
        "relative grid gap-6 sm:grid-cols-2",
        steps.length >= 5 ? "lg:grid-cols-5" : "lg:grid-cols-4",
        className,
      )}
    >
      <span
        aria-hidden
        className="absolute left-[8%] right-[8%] top-7 hidden h-0.5 bg-gradient-to-r from-transparent via-accent to-transparent lg:block"
      />
      {steps.map((item, index) => {
        const label = item.step ?? String(index + 1).padStart(2, "0");
        return (
          <li key={item.title} className="relative flex flex-col items-center text-center">
            <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-2 border-accent bg-surface font-display text-sm font-bold text-brand-900 shadow-soft">
              {label}
            </span>
            <span className="mt-3 font-display text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
              {label}
            </span>
            <h3 className="mt-2 font-display text-base font-semibold text-brand-900 sm:text-lg">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.body}</p>
          </li>
        );
      })}
    </ol>
  );
}
