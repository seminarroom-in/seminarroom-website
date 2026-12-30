import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBand } from "@/components/sections/CtaBand";
import { ImpactStats } from "@/components/sections/ImpactStats";
import { createMetadata } from "@/lib/seo";
import { formats } from "@/content/formats";
import { IconCheck } from "@/components/ui/icons";

export const metadata = createMetadata({
  title: "For Institutions",
  description:
    "Partner with Seminarroom for curriculum-aligned industry engagement, readiness programs, and AI training that strengthen student employability.",
  path: "/for-institutions",
});

const benefits = [
  "Industry engagement mapped to academic requirements",
  "Expert-led sessions and multi-level readiness courses",
  "Flexible formats: Certificate, Workshop, Seminar, FDP, Guest Lecture, Projects, Professor of Practice",
  "Support for student employability and placement-oriented AI training",
  "Feedback loops and documentation that support institutional reporting",
];

export default function ForInstitutionsPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "For Institutions" }]}
        eyebrow="For institutions"
        title="Make industry relevance a campus operating advantage"
        description="Seminarroom helps universities and colleges deliver curriculum-aligned industry exposure without adding operational complexity to academic teams."
      />
      <Section variant="muted" size="lg">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading title="Institutional benefits" />
            <ul className="mt-6 space-y-3">
              {benefits.map((item) => (
                <li key={item} className="flex gap-3 text-ink-muted">
                  <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading title="Delivery formats" />
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {formats.map((format) => (
                <Card key={format.id} className="!p-4">
                  <p className="font-semibold text-brand-900">{format.label}</p>
                  <p className="mt-1 text-sm text-ink-muted">{format.definition}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </Section>
      <ImpactStats showHeading={false} />
      <CtaBand
        title="Book an institutional consultation"
        primaryHref="/contact?type=institution"
        primaryLabel="Partner With Us"
      />
    </>
  );
}
