import Image from "next/image";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FlowChips } from "@/components/infographics/FlowChips";
import { InfographicFrame } from "@/components/infographics/InfographicFrame";
import { CtaBand } from "@/components/sections/CtaBand";
import { createMetadata } from "@/lib/seo";
import { iipApproachPoints, iipExample, iipOutcomes } from "@/content/iip";
import { iipPartnerExamples } from "@/content/partners";

export const metadata = createMetadata({
  title: "Industry Inspiration Program (IIP)",
  description:
    "Short, expert-led Industry Inspiration sessions that connect academic subjects to industry problem statements, trends, and careers.",
  path: "/programs/industry-inspiration",
});

export default function IipPage() {
  return (
    <>
      <PageHeader
        crumbs={[
          { label: "Programs", href: "/programs" },
          { label: "Industry Inspiration Program" },
        ]}
        eyebrow="IIP"
        title="Industry Inspiration Program"
        description="Insightful expert sessions that bring awareness around industry problem statements, future trends, and career opportunities—developed with academic partners."
        actions={
          <>
            <Button href="/contact?type=institution&program=iip" showArrow>
              Enquire about IIP
            </Button>
            <Button href="/for-institutions" variant="secondary">
              For institutions
            </Button>
          </>
        }
      />

      <Section variant="muted" size="lg">
        <SectionHeading
          title="Our approach"
          description="Sessions explore every subject to bring awareness around industry realities."
        />
        <InfographicFrame tone="tint" className="mt-8">
          <FlowChips steps={[...iipApproachPoints]} />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {iipOutcomes.map((item) => (
              <div key={item.title} className="rounded-2xl border border-border bg-surface p-5 shadow-soft">
                <h3 className="font-display text-lg font-semibold text-brand-900">{item.title}</h3>
                <p className="mt-2 text-sm text-ink-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </InfographicFrame>
      </Section>

      <Section variant="canvas" size="lg">
        <SectionHeading title="Featured session example" />
        <InfographicFrame tone="surface" className="mt-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">How it works</p>
          <div className="mt-4 grid gap-6 md:grid-cols-2">
            <div>
              <p className="text-sm text-ink-muted">Subject</p>
              <p className="font-semibold text-brand-900">{iipExample.subject}</p>
              <p className="mt-3 text-sm text-ink-muted">Problem statement</p>
              <p className="font-semibold text-brand-900">{iipExample.problem}</p>
            </div>
            <div>
              <p className="text-sm text-ink-muted">Expert</p>
              <p className="font-semibold text-brand-900">
                {iipExample.expert}, {iipExample.role}
              </p>
              <p className="mt-3 text-sm text-ink-muted">Partner</p>
              <p className="font-semibold text-brand-900">{iipExample.company}</p>
              <p className="mt-1 text-sm text-ink-muted">{iipExample.companyBlurb}</p>
            </div>
          </div>
        </InfographicFrame>
      </Section>

      <Section variant="muted" size="lg">
        <SectionHeading
          title="Program examples"
          description="Curriculum topics mapped to industry problem statements and partner organizations."
        />
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {iipPartnerExamples.map((example) => (
            <Card as="li" key={example.subject} interactive className="flex gap-4 !p-5">
              <div className="flex h-16 w-28 shrink-0 items-center justify-center rounded-xl bg-surface-2 px-2">
                <Image
                  src={example.logo}
                  alt={`${example.partner} logo`}
                  width={112}
                  height={40}
                  className="h-10 w-auto max-w-full object-contain"
                />
              </div>
              <div>
                <p className="font-semibold text-brand-900">{example.subject}</p>
                <p className="mt-1 text-sm text-ink-muted">Problem: {example.problem}</p>
                <p className="mt-1 text-sm text-ink-muted">Partner: {example.partner}</p>
              </div>
            </Card>
          ))}
        </ul>
      </Section>

      <CtaBand
        title="Bring IIP to your campus"
        description="Curriculum-mapped industry sessions with end-to-end coordination."
        primaryHref="/contact?type=institution&program=iip"
        primaryLabel="Partner on IIP"
      />
    </>
  );
}
