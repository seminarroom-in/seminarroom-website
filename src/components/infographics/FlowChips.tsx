import { cn } from "@/lib/cn";

type Chip = string | { title: string; description?: string };

export function FlowChips({
  steps,
  className,
}: {
  steps: readonly Chip[];
  className?: string;
}) {
  return (
    <ol className={cn("flex flex-wrap items-center justify-center gap-2", className)}>
      {steps.map((step, index) => {
        const title = typeof step === "string" ? step : step.title;
        const description = typeof step === "string" ? undefined : step.description;
        return (
          <li key={title} className="flex items-center gap-2">
            <span className="inline-flex max-w-xs items-start gap-2 rounded-full border border-border bg-surface px-3.5 py-2 shadow-soft sm:px-4">
              <span className="mt-0.5 font-display text-[11px] font-bold text-accent">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>
                <span className="block text-sm font-semibold text-brand-900">{title}</span>
                {description ? (
                  <span className="mt-0.5 block text-xs leading-snug text-ink-muted">{description}</span>
                ) : null}
              </span>
            </span>
            {index < steps.length - 1 ? (
              <span aria-hidden className="hidden text-accent sm:inline">
                →
              </span>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
