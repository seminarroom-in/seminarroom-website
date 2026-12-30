import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { InfographicFrame } from "@/components/infographics/InfographicFrame";
import { ProgramOrbit } from "@/components/infographics/ProgramOrbit";
import { CtaBand } from "@/components/sections/CtaBand";
import { createMetadata } from "@/lib/seo";
import { formats } from "@/content/formats";
import { domains, programs } from "@/content/programs";

export const metadata = createMetadata({
  title: "Our Programs",
  description:
    "Explore Seminarroom programs: Industry Inspiration, Corporate Readiness, and AI Training for Placements—plus flexible delivery formats.",
  path: "/programs",
});

export default function ProgramsPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Programs" }]}
        eyebrow="Our programs"
        title="Industry-aligned learning for campuses and careers"
        description="Choose the pathway that fits your academic goals—then deliver it through Certificate, Workshop, Seminar, FDP, Guest Lecture, Projects, or Professor of Practice formats."
      />

      <Section variant="muted" size="lg">
        <SectionHeading
          title="Three flagship pathways"
          description="Explore each program for curriculum fit, delivery model, and outcomes."
        />
        <div className="mt-6">
          <ProgramOrbit programs={programs} />
        </div>
      </Section>

      <Section variant="canvas" size="md">
        <SectionHeading
          title="Delivery formats"
          description="Available across programs—no separate landing pages required."
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {formats.map((format) => (
            <Card key={format.id} className="!p-5">
              <p className="font-semibold text-brand-900">{format.label}</p>
              <p className="mt-2 text-sm text-ink-muted">{format.definition}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section variant="muted" size="md">
        <SectionHeading title="Domains we cover" />
        <InfographicFrame tone="tint" className="mt-8 !p-5 sm:!p-6">
          <ul className="flex flex-wrap gap-2">
            {domains.map((domain) => (
              <li
                key={domain}
                className="rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium shadow-soft"
              >
                {domain}
              </li>
            ))}
          </ul>
        </InfographicFrame>
      </Section>

      <CtaBand
        title="Not sure which program fits?"
        description="Tell us about your institution or cohort and we’ll recommend a path."
      />
    </>
  );
}
