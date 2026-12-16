import { formats } from "@/content/formats";

export function FormatChips({ showDefinitions = true }: { showDefinitions?: boolean }) {
  return (
    <div>
      <ul className="flex flex-wrap gap-2">
        {formats.map((format) => (
          <li
            key={format.id}
            className="rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold text-brand-900"
          >
            {format.label}
          </li>
        ))}
      </ul>
      {showDefinitions ? (
        <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {formats.map((format) => (
            <div key={format.id} className="border-t border-border pt-4">
              <dt className="font-display font-semibold text-brand-900">{format.label}</dt>
              <dd className="mt-1 text-sm text-ink-muted">{format.definition}</dd>
            </div>
          ))}
        </dl>
      ) : null}
    </div>
  );
}
