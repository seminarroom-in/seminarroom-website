import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/cn";

const tones = [
  "from-brand-100 to-surface",
  "from-accent-soft to-surface",
  "from-brand-100/80 to-accent-soft/40",
  "from-accent-soft/70 to-brand-100/50",
];

export function JourneyTimeline({
  steps,
}: {
  steps: readonly { title: string; body: string }[];
}) {
  return (
    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, index) => (
        <li key={step.title}>
          <Card
            className={cn(
              "h-full border-0 bg-gradient-to-br shadow-card",
              tones[index % tones.length],
            )}
          >
            <p className="font-display text-sm font-bold text-accent">0{index + 1}</p>
            <h3 className="mt-3 text-xl font-semibold text-brand-900">{step.title}</h3>
            <p className="mt-2 text-sm text-ink-muted">{step.body}</p>
          </Card>
        </li>
      ))}
    </ol>
  );
}
