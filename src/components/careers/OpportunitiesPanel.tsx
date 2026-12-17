"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { formatOpportunityDate, type Opportunity } from "@/lib/opportunities";

const fieldClass =
  "mt-1 w-full rounded-md border border-border bg-surface px-3 py-2.5 text-base text-ink";

type Props = {
  items: Opportunity[];
  unavailable: boolean;
};

export function OpportunitiesPanel({ items, unavailable }: Props) {
  const [selected, setSelected] = useState<Opportunity | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState<string | null>(null);

  async function copy(item: Opportunity) {
    const details = [
      `Trainer opportunity: ${item.title}`,
      `${item.institution.name}${item.institution.location ? `, ${item.institution.location}` : ""}`,
      `${formatOpportunityDate(item.startDate)} – ${formatOpportunityDate(item.endDate)}`,
      item.trainingType,
      item.program,
      item.workshopTopic,
      `Apply: ${window.location.origin}/careers#${item.id}`,
    ]
      .filter(Boolean)
      .join("\n");
    try {
      await navigator.clipboard.writeText(details);
      setCopied(item.id);
    } catch {
      setMessage("Could not copy. Please use your browser’s copy command.");
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selected) return;
    setBusy(true);
    setMessage("");
    const form = event.currentTarget;
    try {
      const raw = Object.fromEntries([...new FormData(form)].filter(([, value]) => String(value).trim() !== ""));
      const slots = [1, 2, 3]
        .map((n) => {
          const start = String(raw[`slot${n}Start`] || "");
          const end = String(raw[`slot${n}End`] || "");
          delete raw[`slot${n}Start`];
          delete raw[`slot${n}End`];
          return start && end
            ? { startAt: new Date(start).toISOString(), endAt: new Date(end).toISOString() }
            : null;
        })
        .filter(Boolean);
      const data = { ...raw, slots };
      const response = await fetch(`/api/opportunities/${selected.id}/apply`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = (await response.json().catch(() => ({}))) as { message?: string };
      if (!response.ok) throw new Error(body.message || "Could not submit application");
      form.reset();
      setSelected(null);
      setMessage("Application received. Our operations team will review your details.");
    } catch (error) {
      setMessage((error as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <Section variant="muted" size="lg">
      <SectionHeading
        eyebrow="Open engagements"
        title="Find your next classroom."
        description="Each engagement has a confirmed date range. Our team reviews applications and maps selected trainers to the college programme."
      />

      {message && !selected ? (
        <p className="mt-8 rounded-2xl border border-border bg-surface px-5 py-4 text-sm font-semibold text-brand-700" role="status">
          {message}
        </p>
      ) : null}

      {unavailable ? (
        <p className="mt-8 rounded-2xl border border-border bg-surface px-5 py-4 text-ink-muted">
          Opportunities are temporarily unavailable. Please check again shortly.
        </p>
      ) : items.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-border bg-surface px-5 py-4 text-ink-muted">
          No trainer opportunities are open right now. Check back for the next engagement.
        </p>
      ) : (
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <li key={item.id}>
              <Card
                as="article"
                id={item.id}
                variant="elevated"
                className="flex h-full scroll-mt-28 flex-col"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-700">
                    Upcoming · trainer opportunity
                  </span>
                  <button
                    type="button"
                    title="Copy opportunity"
                    aria-label={`Copy ${item.title} opportunity`}
                    onClick={() => copy(item)}
                    className="shrink-0 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-brand-700 transition hover:border-brand-700/30 hover:bg-brand-50"
                  >
                    {copied === item.id ? "Copied ✓" : "Copy"}
                  </button>
                </div>
                <h3 className="mt-5 font-display text-display-sm font-bold text-brand-900">{item.title}</h3>
                <p className="mt-2 text-sm text-ink-muted">
                  {item.institution.name}
                  {item.institution.location ? ` · ${item.institution.location}` : ""}
                </p>
                <dl className="mt-5 grid flex-1 grid-cols-2 gap-4 border-t border-border pt-5">
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-700">Dates</dt>
                    <dd className="mt-1 text-sm text-ink">
                      {formatOpportunityDate(item.startDate)} – {formatOpportunityDate(item.endDate)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-700">Training</dt>
                    <dd className="mt-1 text-sm text-ink">{item.trainingType}</dd>
                  </div>
                  {item.program ? (
                    <div>
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-700">Programme</dt>
                      <dd className="mt-1 text-sm text-ink">{item.program}</dd>
                    </div>
                  ) : null}
                  {item.workshopTopic ? (
                    <div>
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-700">Topic</dt>
                      <dd className="mt-1 text-sm text-ink">{item.workshopTopic}</dd>
                    </div>
                  ) : null}
                  {item.batches > 1 ? (
                    <div>
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-700">Batches</dt>
                      <dd className="mt-1 text-sm text-ink">{item.batches}</dd>
                    </div>
                  ) : null}
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-700">Trainers required</dt>
                    <dd className="mt-1 text-sm text-ink">{item.trainersRequired}</dd>
                  </div>
                </dl>
                <div className="mt-6">
                  <Button
                    type="button"
                    showArrow
                    onClick={() => {
                      setSelected(item);
                      setMessage("");
                    }}
                  >
                    Apply as trainer
                  </Button>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      )}

      {selected ? (
        <div
          className="fixed inset-0 z-50 grid place-items-center overflow-auto bg-brand-950/70 p-4"
          onClick={() => setSelected(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Apply for ${selected.title}`}
            className="relative w-full max-w-2xl rounded-3xl border border-border bg-surface p-6 shadow-elevated sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close application"
              onClick={() => setSelected(null)}
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-brand-50 text-xl text-brand-700"
            >
              ×
            </button>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-700">Trainer application</p>
            <h2 className="mt-2 font-display text-display-md font-bold text-brand-900">{selected.title}</h2>
            <p className="mt-2 text-sm text-ink-muted">
              {selected.institution.name} · {formatOpportunityDate(selected.startDate)} –{" "}
              {formatOpportunityDate(selected.endDate)}
            </p>

            <form onSubmit={submit} className="mt-6 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="text-sm font-semibold">
                    Full name <span className="text-danger">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    autoComplete="name"
                    minLength={2}
                    maxLength={120}
                    required
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="text-sm font-semibold">
                    Email <span className="text-danger">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={254}
                    required
                    className={fieldClass}
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="phone" className="text-sm font-semibold">
                    Phone <span className="text-danger">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    minLength={7}
                    maxLength={40}
                    required
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="city" className="text-sm font-semibold">
                    City
                  </label>
                  <input id="city" name="city" maxLength={120} className={fieldClass} />
                </div>
              </div>

              <div>
                <label htmlFor="experience" className="text-sm font-semibold">
                  Relevant training experience
                </label>
                <textarea
                  id="experience"
                  name="experience"
                  rows={3}
                  maxLength={500}
                  placeholder="Subjects, industries and teaching experience"
                  className={fieldClass}
                />
              </div>

              <div>
                <label htmlFor="profileUrl" className="text-sm font-semibold">
                  LinkedIn or portfolio URL <span className="font-normal text-ink-soft">(optional)</span>
                </label>
                <input id="profileUrl" name="profileUrl" type="url" placeholder="https://" className={fieldClass} />
              </div>

              <div>
                <label htmlFor="message" className="text-sm font-semibold">
                  Message <span className="font-normal text-ink-soft">(optional)</span>
                </label>
                <textarea id="message" name="message" rows={3} maxLength={2000} className={fieldClass} />
              </div>

              <p className="text-sm text-ink-muted">Offer up to three meeting slots (date and time, IST).</p>
              {[1, 2, 3].map((n) => (
                <div className="grid gap-5 sm:grid-cols-2" key={n}>
                  <div>
                    <label htmlFor={`slot${n}Start`} className="text-sm font-semibold">
                      Slot {n} start {n === 1 ? <span className="text-danger">*</span> : null}
                    </label>
                    <input
                      id={`slot${n}Start`}
                      name={`slot${n}Start`}
                      type="datetime-local"
                      required={n === 1}
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label htmlFor={`slot${n}End`} className="text-sm font-semibold">
                      Slot {n} end {n === 1 ? <span className="text-danger">*</span> : null}
                    </label>
                    <input
                      id={`slot${n}End`}
                      name={`slot${n}End`}
                      type="datetime-local"
                      required={n === 1}
                      className={fieldClass}
                    />
                  </div>
                </div>
              ))}

              <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
                <label>
                  Website
                  <input name="website" tabIndex={-1} autoComplete="off" />
                </label>
              </div>

              <Button type="submit" disabled={busy} showArrow>
                {busy ? "Submitting…" : "Submit application"}
              </Button>
              {message ? (
                <p className="rounded-xl border border-[#e7aeb5] bg-[#fff0f1] px-3 py-2.5 text-sm text-danger" role="alert">
                  {message}
                </p>
              ) : null}
              <p className="text-sm text-ink-muted">Your details will be used to review this trainer opportunity.</p>
            </form>
          </div>
        </div>
      ) : null}
    </Section>
  );
}
