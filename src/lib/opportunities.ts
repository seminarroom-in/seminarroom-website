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
