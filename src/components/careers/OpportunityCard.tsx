import { Card } from "@/components/ui/Card";
import { IconArrow, IconCalendar, IconCheck, IconCopy, IconProgramme } from "@/components/ui/icons";
import { cn } from "@/lib/cn";
import { formatOpportunityDateRange, opportunityProgress, type Opportunity } from "@/lib/opportunities";

type Props = {
  item: Opportunity;
  copied: boolean;
  onCopy: () => void;
  onApply: () => void;
};

/** A short summary; the application window has the rest. Spans three rows of the list's grid so a row of cards lines up. */
export function OpportunityCard({ item, copied, onCopy, onApply }: Props) {
  const progress = opportunityProgress(item);

  return (
    <Card
      as="article"
      id={item.id}
      className="row-span-3 grid scroll-mt-28 grid-rows-subgrid gap-0 rounded-xl p-5 shadow-none transition-colors hover:border-brand-300 sm:p-5"
    >
      <div className="flex items-start gap-2">
        <div className="min-w-0 flex-1">
          <h3 className="text-base font-semibold leading-snug">{item.title}</h3>
          <p className="mt-1 text-sm text-ink-muted">
            {[item.institution.name, item.institution.location].filter(Boolean).join(", ")}
          </p>
        </div>
        <button
          type="button"
          title="Copy details"
          aria-label={copied ? `Copied details of ${item.title}` : `Copy details of ${item.title}`}
          onClick={onCopy}
          className="-mr-2 -mt-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-brand-50 hover:text-brand-700"
        >
          {copied ? <IconCheck className="h-4 w-4 text-success" /> : <IconCopy className="h-4 w-4" />}
        </button>
      </div>

      <ul className="mt-3 space-y-1 text-sm text-ink">
        <li className="flex gap-2">
          <IconCalendar className="mt-0.5 h-4 w-4 text-ink-muted" />
          {formatOpportunityDateRange(item)}
        </li>
        <li className="flex gap-2">
          <IconProgramme className="mt-0.5 h-4 w-4 text-ink-muted" />
          {[item.program, item.trainingType].filter(Boolean).join(" · ")}
        </li>
      </ul>

      <div className="mt-3 flex items-center justify-between gap-3 self-end text-sm">
        <span className="inline-flex items-center gap-1.5 text-ink-muted">
          <span aria-hidden className={cn("h-1.5 w-1.5 rounded-full", progress === "Upcoming" ? "bg-accent" : "bg-success")} />
          {progress}
        </span>
        <button
          type="button"
          aria-label={`Apply for ${item.title}`}
          onClick={onApply}
          className="group inline-flex min-h-9 items-center gap-1.5 rounded-md border border-brand-700/25 px-3.5 font-semibold text-brand-700 transition-colors hover:border-brand-700 hover:bg-brand-700 hover:text-white"
        >
          Apply
          <IconArrow className="h-3.5 w-3.5" />
        </button>
      </div>
    </Card>
  );
}
