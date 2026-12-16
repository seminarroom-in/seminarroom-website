import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Faq } from "@/components/ui/Faq";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FlowChips } from "@/components/infographics/FlowChips";
import { InfographicFrame } from "@/components/infographics/InfographicFrame";
import { CtaBand } from "@/components/sections/CtaBand";
import { createMetadata } from "@/lib/seo";
import { IconCheck } from "@/components/ui/icons";

export const metadata = createMetadata({
  title: "AI Training for Placements",
  description:
    "Seminarroom’s AI Training for Placements helps students build practical AI skills, portfolio work, and placement readiness with approximate outcome framing.",
  path: "/programs/ai-training-for-placements",
});

const journey = [
  "Industry-aligned AI skills",
  "Applied projects",
  "Mentor guidance",
  "Placement support",
] as const;

const gains = [
  "Industry-aligned AI concepts applied to real project contexts",
  "Mentor-guided learning with portfolio-ready outcomes",
  "Placement assistance through Seminarroom’s institutional and corporate network",
  "Pathways for technical and non-technical student streams where applicable",
];

const faqs = [
  {
    q: "Who is this program for?",
    a: "Students and campuses preparing learners for AI-aware roles—with placement support as part of the journey.",
  },
  {
    q: "Are package figures guaranteed?",
    a: "No. Any package references on Seminarroom materials are approximate expectations only and depend on individual performance and employer decisions.",
  },
  {
    q: "How do institutions engage?",
    a: "Campuses can request a consultation to scope cohort fit, delivery model, and placement-support coordination.",
  },
];

export default function AiTrainingPage() {
  return (
    <>
      <PageHeader
        crumbs={[
          { label: "Programs", href: "/programs" },
          { label: "AI Training for Placements" },
        ]}
        eyebrow="AI Training for Placements"
        title="Practical AI skills with placement support"
        description="A Seminarroom program that helps students build applied AI capability and prepare for interviews—without a separate consumer sub-brand."
        actions={
          <>
            <Button href="/contact?type=student&program=ai" showArrow>
              Enquire as a student
            </Button>
            <Button href="/contact?type=institution&program=ai" variant="secondary">
              Bring this to campus
            </Button>
          </>
        }
      />

      <Section variant="canvas" size="sm">
        <Card variant="outline" className="!py-4">
          <p className="text-sm text-ink-muted">
            Approximate outcomes only. Placement results vary by student performance, market conditions, and
            employer hiring decisions.
          </p>
        </Card>
      </Section>

      <Section variant="muted" size="md">
        <SectionHeading title="How the journey flows" />
        <InfographicFrame tone="tint" className="mt-8">
          <FlowChips steps={[...journey]} />
        </InfographicFrame>
      </Section>

      <Section variant="canvas" size="lg">
        <SectionHeading title="What learners walk away with" />
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {gains.map((item) => (
            <Card as="li" key={item} interactive className="flex gap-3 !p-5">
              <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" />
              <span className="text-ink-muted">{item}</span>
            </Card>
          ))}
        </ul>
      </Section>

      <Section variant="muted" size="lg">
        <SectionHeading title="Frequently asked questions" />
        <div className="mx-auto mt-8 max-w-3xl">
          <Faq items={faqs} />
        </div>
      </Section>

      <CtaBand
        title="Start an AI training conversation"
        description="Students, parents, and institutions can enquire about the next cohort."
        primaryHref="/contact?program=ai"
        primaryLabel="Enquire now"
      />
    </>
  );
}
