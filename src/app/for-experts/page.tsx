import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpeakerCard } from "@/components/ui/SpeakerCard";
import { CtaBand } from "@/components/sections/CtaBand";
import { createMetadata } from "@/lib/seo";
import { impactStats } from "@/content/stats";
import { speakers } from "@/content/speakers";

export const metadata = createMetadata({
  title: "For Industry Experts",
  description:
    "Join Seminarroom’s network of industry professionals engaging with higher education institutions across India.",
  path: "/for-experts",
});

export default function ForExpertsPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "For Industry Experts" }]}
        eyebrow="For industry experts"
        title="Share practice. Shape the next generation of talent."
        description="Seminarroom invites practitioners, mentors, and trainers to engage with campuses through curated sessions and programs."
      />
      <Section variant="canvas" size="sm">
        <ul className="grid gap-4 sm:grid-cols-3">
          {impactStats.slice(0, 3).map((stat) => (
            <li key={stat.label} className="rounded-2xl border border-border bg-surface p-5 shadow-soft">
              <p className="font-display text-display-sm font-bold text-brand-700">{stat.value}</p>
              <p className="mt-1 text-sm text-ink-muted">{stat.label}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section variant="muted" size="lg">
        <SectionHeading
          title="Previous speakers"
          description="A sample of industry professionals who have engaged through Seminarroom—not permanent faculty."
        />
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {speakers
            .filter((s) => s.image)
            .map((speaker) => (
              <li key={speaker.name}>
                <SpeakerCard speaker={speaker} />
              </li>
            ))}
        </ul>
      </Section>
      <CtaBand
        title="Become an industry expert with Seminarroom"
        description="Join the network, or apply directly to an open campus engagement."
        primaryHref="/contact?type=expert"
        primaryLabel="Apply to engage"
        secondaryHref="/careers"
        secondaryLabel="View open engagements"
      />
    </>
  );
}
