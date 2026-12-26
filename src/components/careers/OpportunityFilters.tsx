import { IconChevron, IconSearch } from "@/components/ui/icons";
import { noFilters, opportunityOptions, type Opportunity, type OpportunityFilterValues } from "@/lib/opportunities";

const controlClass =
  "min-h-11 w-full rounded-md border border-border bg-surface text-base text-ink transition-colors hover:border-border-strong sm:text-sm";

const selects = [
  { key: "programme", label: "Programme", all: "All programmes", className: "" },
  { key: "location", label: "Location", all: "All locations", className: "" },
  { key: "trainingType", label: "Training type", all: "All training types", className: "col-span-2 sm:col-span-1" },
] as const;

type Props = {
  items: Opportunity[];
  shown: number;
  value: OpportunityFilterValues;
  onChange: (next: OpportunityFilterValues) => void;
};

export function OpportunityFilters({ items, shown, value, onChange }: Props) {
  const active = Object.values(value).some((entry) => entry.trim());

  return (
    <div role="search" aria-label="Filter trainer opportunities" className="mt-10">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-[minmax(0,1.6fr)_repeat(3,minmax(0,1fr))]">
        <div className="relative col-span-2 sm:col-span-3 lg:col-span-1">
          <IconSearch className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <input
            type="search"
            aria-label="Search opportunities"
            placeholder="Search course, topic or college"
            value={value.search}
            maxLength={100}
            onChange={(event) => onChange({ ...value, search: event.target.value })}
            className={`${controlClass} pl-10 pr-3 placeholder:text-ink-muted`}
          />
        </div>
        {selects.map(({ key, label, all, className }) => (
          <div key={key} className={`relative ${className}`}>
            <select
              aria-label={label}
              value={value[key]}
              onChange={(event) => onChange({ ...value, [key]: event.target.value })}
              className={`${controlClass} appearance-none truncate pl-3.5 pr-9`}
            >
              <option value="">{all}</option>
              {opportunityOptions(items, key).map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <IconChevron className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          </div>
        ))}
      </div>
      <div className="mt-3 flex min-h-11 items-center justify-between gap-3 text-sm text-ink-muted">
        <p role="status">
          {active ? `Showing ${shown} of ${items.length}` : items.length} {items.length === 1 ? "opportunity" : "opportunities"}
        </p>
        {active ? (
          <button
            type="button"
            onClick={() => onChange(noFilters)}
            className="-mr-1 min-h-11 rounded-md px-1 font-semibold text-brand-700 underline-offset-4 transition-colors hover:text-brand-900 hover:underline"
          >
            Clear filters
          </button>
        ) : null}
      </div>
    </div>
  );
}
