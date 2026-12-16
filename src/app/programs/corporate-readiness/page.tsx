import Image from "next/image";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CycleDiagram } from "@/components/infographics/CycleDiagram";
import { InfographicFrame } from "@/components/infographics/InfographicFrame";
import { CtaBand } from "@/components/sections/CtaBand";
import { createMetadata } from "@/lib/seo";
import { programCategoryMarks } from "@/content/partners";

export const metadata = createMetadata({
  title: "Corporate Readiness Program (CRP)",
  description:
    "Seminarroom’s Corporate Readiness Program delivers multi-level certificate courses that bridge industry skill gaps with practice, tools, and readiness support.",
  path: "/programs/corporate-readiness",
});

const methodology = [
  { title: "Acquire", body: "Learn from subject-matter experts and industry practitioners." },
  { title: "Elevate", body: "Practice and sharpen newly acquired skills." },
  { title: "Thrive", body: "Compete, apply learning, and earn recognition." },
  { title: "Conquer", body: "Build a stronger skill profile and attract recruiters." },
] as const;

const tracks = [
  {
    title: "Commerce & Management",
    items: ["Finance", "Marketing", "HRMS", "Power BI", "Business Analytics", "Digital Marketing"],
  },
  {
    title: "Technology",
    items: ["Full Stack Development", "AI/ML", "Cloud Computing", "Cybersecurity", "Python", "Java"],
  },
  {
    title: "Food Science",
    items: ["FOSTAC", "HACCP", "Food Technology"],
  },
];

export default function CrpPage() {
  return (
    <>
      <PageHeader
        crumbs={[
          { label: "Programs", href: "/programs" },
          { label: "Corporate Readiness Program" },
        ]}
        eyebrow="CRP"
        title="Corporate Readiness Program"
        description="Carefully curated certificate courses developed with current industry requirements—so students remain professionally competitive."
        actions={
          <>
            <Button href="/contact?type=institution&program=crp" showArrow>
              Enquire about CRP
            </Button>
            <Button href="/programs" variant="secondary">
              All programs
            </Button>
          </>
        }
      />

      <Section variant="muted" size="lg">
        <SectionHeading title="Acquire · Elevate · Thrive · Conquer" />
        <div className="mt-8">
          <InfographicFrame tone="surface">
            <CycleDiagram steps={methodology} />
          </InfographicFrame>
        </div>
      </Section>

      <Section variant="canvas" size="md">
        <SectionHeading
          title="Program categories"
          description="Category marks carried forward from the existing Seminarroom website."
        />
        <InfographicFrame tone="tint" className="mt-8">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {programCategoryMarks.map((mark) => (
              <li
                key={mark.name}
                className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-surface px-4 py-5 text-center shadow-soft"
              >
                <Image src={mark.src} alt="" width={72} height={72} className="h-16 w-16 object-contain" />
                <p className="font-semibold text-brand-900">{mark.name}</p>
              </li>
            ))}
          </ul>
        </InfographicFrame>
      </Section>

      <Section variant="muted" size="lg">
        <SectionHeading
          title="Training domains"
          description="Illustrative domains offered through CRP—final schedules are planned with each institution."
        />
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {tracks.map((track) => (
            <Card key={track.title} interactive>
              <h3 className="text-xl font-semibold">{track.title}</h3>
              <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-ink-muted">
                {track.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Section>

      <CtaBand
        title="Build corporate readiness into your curriculum"
        primaryHref="/contact?type=institution&program=crp"
        primaryLabel="Partner on CRP"
      />
    </>
  );
}
