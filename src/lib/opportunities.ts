export type Opportunity = {
  id: string;
  title: string;
  trainingType: string;
  program?: string | null;
  semester?: string | null;
  workshopTopic?: string | null;
  startDate: string;
  endDate: string;
  startTime?: string | null;
  endTime?: string | null;
  batches: number;
  trainersRequired: number;
  hours?: string | null;
  institution: { name: string; location?: string | null };
};

export function formatOpportunityDate(value: string) {
  return new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeZone: "UTC" }).format(new Date(value));
}

/** "17 – 26 Dec 2026", repeating the month or year only when it changes, and one date for a single day. */
export function formatOpportunityDateRange({ startDate, endDate }: Pick<Opportunity, "startDate" | "endDate">) {
  const [start, end] = [startDate, endDate].map((value) => formatOpportunityDate(value).split(" "));
  if (start.join() === end.join()) return end.join(" ");
  const shown = start[2] !== end[2] ? start : start[1] !== end[1] ? start.slice(0, 2) : start.slice(0, 1);
  return `${shown.join(" ")} – ${end.join(" ")}`;
}

/** Where today falls in the engagement, by the calendar in India. */
export function opportunityProgress({ startDate }: Pick<Opportunity, "startDate">, now = new Date()) {
  const today = new Date(now.getTime() + 5.5 * 60 * 60 * 1000).toISOString().slice(0, 10);
  const start = startDate.slice(0, 10);
  if (today < start) return "Upcoming";
  return today === start ? "Starts today" : "In progress";
}

/** The topic, unless it is still the "Topic Pending" placeholder or only repeats the title. */
export function opportunityTopic({ title, workshopTopic }: Pick<Opportunity, "title" | "workshopTopic">) {
  const topic = workshopTopic?.trim();
  return topic && !/^topic pending$/i.test(topic) && topic !== title.trim() ? topic : null;
}

/** "10:00" to "10:00 am". */
function formatTime(value: string) {
  const [hours, minutes] = value.split(":").map(Number);
  return `${hours % 12 || 12}:${String(minutes).padStart(2, "0")} ${hours < 12 ? "am" : "pm"}`;
}

/** Daily session times (always IST) and total hours, whichever are known. */
export function formatOpportunityTimings(item: Pick<Opportunity, "startTime" | "endTime" | "hours">) {
  return [
    item.startTime && item.endTime ? `${formatTime(item.startTime)} – ${formatTime(item.endTime)} IST` : null,
    Number(item.hours) > 0 ? `${Number(item.hours)} hours in total` : null,
  ]
    .filter(Boolean)
    .join(" · ");
}

export const noFilters = { search: "", programme: "", location: "", trainingType: "" };
export type OpportunityFilterValues = typeof noFilters;
type OptionKey = Exclude<keyof OpportunityFilterValues, "search">;

const clean = (value?: string | null) => (value ?? "").trim().replace(/\s+/g, " ");
const same = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();

function optionValue(item: Opportunity, key: OptionKey) {
  return clean({ programme: item.program, location: item.institution.location, trainingType: item.trainingType }[key]);
}

/** The choices for one filter, taken from the open listings. Spellings that differ only in case count as one. */
export function opportunityOptions(items: Opportunity[], key: OptionKey) {
  const options: string[] = [];
  for (const item of items) {
    const value = optionValue(item, key);
    if (value && !options.some((option) => same(option, value))) options.push(value);
  }
  return options.sort((a, b) => a.localeCompare(b, "en"));
}

/** Listings that match every chosen filter and contain every search word. */
export function filterOpportunities(items: Opportunity[], filters: OpportunityFilterValues) {
  const words = clean(filters.search).toLowerCase().split(" ").filter(Boolean);
  return items.filter((item) => {
    const text = [item.title, opportunityTopic(item), item.program, item.trainingType, item.institution.name, item.institution.location]
      .map(clean)
      .join(" ")
      .toLowerCase();
    return (
      words.every((word) => text.includes(word)) &&
      (["programme", "location", "trainingType"] as const).every((key) => !filters[key] || same(optionValue(item, key), filters[key]))
    );
  });
}

export function apiInternalOrigin() {
  return process.env.API_INTERNAL_ORIGIN || "http://127.0.0.1:4000";
}

export async function fetchOpportunities(): Promise<{ items: Opportunity[]; unavailable: boolean }> {
  try {
    const response = await fetch(`${apiInternalOrigin()}/api/v1/public/opportunities`, {
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error("Opportunity feed unavailable");
    const body = (await response.json()) as { items?: Opportunity[] };
    return { items: body.items ?? [], unavailable: false };
  } catch {
    return { items: [], unavailable: true };
  }
}
