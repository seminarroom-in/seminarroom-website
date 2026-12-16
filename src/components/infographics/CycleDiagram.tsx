import { cn } from "@/lib/cn";

type CycleStep = {
  title: string;
  body: string;
};

export function CycleDiagram({
  steps,
  className,
}: {
  steps: readonly CycleStep[];
  className?: string;
}) {
  const top = steps.slice(0, 2);
  const bottom = steps.slice(2, 4).reverse();

  return (
    <div className={cn(className)}>
      {/* Desktop / tablet cycle */}
      <div className="hidden sm:block">
        <ol className="grid gap-3 sm:grid-cols-2">
          {top.map((step, index) => (
            <CycleNode
              key={step.title}
              index={index}
              title={step.title}
              body={step.body}
              arrow={index === 0 ? "right" : "down"}
            />
          ))}
        </ol>
        <ol className="mt-3 grid gap-3 sm:grid-cols-2">
          {bottom.map((step, visualIndex) => {
            const index = steps.length - 1 - visualIndex;
            return (
              <CycleNode
                key={step.title}
                index={index}
                title={step.title}
                body={step.body}
                arrow={visualIndex === 0 ? "left" : undefined}
              />
            );
          })}
        </ol>
      </div>

      {/* Mobile stacked list */}
      <ol className="space-y-3 sm:hidden">
        {steps.map((step, index) => (
          <li key={step.title} className="flex gap-3 rounded-2xl border border-border bg-surface-tint p-4">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-900 font-display text-xs font-bold text-accent">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <p className="font-display font-semibold text-brand-900">{step.title}</p>
              <p className="mt-1 text-sm text-ink-muted">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function CycleNode({
  index,
  title,
  body,
  arrow,
}: {
  index: number;
  title: string;
  body: string;
  arrow?: "right" | "down" | "left";
}) {
  return (
    <li className="relative flex gap-3 rounded-2xl border border-border bg-surface-tint p-5">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-900 font-display text-xs font-bold text-accent">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div>
        <p className="font-display font-semibold text-brand-900">{title}</p>
        <p className="mt-1 text-sm leading-relaxed text-ink-muted">{body}</p>
      </div>
      {arrow === "right" ? (
        <span aria-hidden className="absolute -right-2 top-1/2 -translate-y-1/2 text-accent">
          →
        </span>
      ) : null}
      {arrow === "left" ? (
        <span aria-hidden className="absolute -left-2 top-1/2 -translate-y-1/2 text-accent">
          ←
        </span>
      ) : null}
      {arrow === "down" ? (
        <span aria-hidden className="absolute -bottom-3 left-1/2 -translate-x-1/2 text-accent">
          ↓
        </span>
      ) : null}
    </li>
  );
}
