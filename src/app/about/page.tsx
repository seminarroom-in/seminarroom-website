import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EcosystemStack } from "@/components/infographics/EcosystemStack";
import { InfographicFrame } from "@/components/infographics/InfographicFrame";
import { ProcessSpine } from "@/components/infographics/ProcessSpine";
import { CtaBand } from "@/components/sections/CtaBand";
import { ImpactStats } from "@/components/sections/ImpactStats";
import { createMetadata } from "@/lib/seo";
import { ecosystemCaption, ecosystemSteps } from "@/content/ecosystem";
import { processSteps } from "@/content/programs";
import { site } from "@/content/site";

export const metadata = createMetadata({
  title: "About Us",
  description:
    "Seminarroom is an EdTech partner connecting higher education institutions with industry professionals for curriculum-aligned learning and career readiness.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "About Us" }]}
        eyebrow="About Seminarroom"
        title="Igniting student aspirations for limitless futures"
        description="Seminarroom facilitates the academic advancement of higher education institutions by connecting them with industry professionals who impart skills aligned with industry needs."
      />

      <Section variant="canvas" size="lg">
        <SectionHeading title="Our ecosystem" description={ecosystemCaption} />
        <InfographicFrame tone="tint" className="mt-10">
          <EcosystemStack items={ecosystemSteps} />
        </InfographicFrame>
      </Section>

      <Section variant="muted" size="lg">
        <SectionHeading
          title="Our approach"
          description="A practical operating model for industry–academia engagement."
        />
        <div className="mt-10">
          <ProcessSpine steps={processSteps} />
        </div>
      </Section>

      <Section variant="canvas" size="md">
        <SectionHeading
          title="Leadership"
          description="Founding team publicly listed in Seminarroom materials."
        />
        <ul className="mt-8 grid gap-5 sm:grid-cols-2">
          <Card as="li" interactive>
            <h3 className="text-xl font-semibold">K N Punith Raj</h3>
            <p className="mt-1 text-ink-muted">CEO & Founder</p>
          </Card>
          <Card as="li" interactive>
            <h3 className="text-xl font-semibold">Pankaj Mehta</h3>
            <p className="mt-1 text-ink-muted">COO & Co-founder</p>
          </Card>
        </ul>
        <p className="mt-6 text-sm text-ink-muted">
          Contact details remain placeholders on this site until finals are supplied. Legal entity:{" "}
          {site.legalName}.
        </p>
      </Section>

      <ImpactStats />
      <CtaBand title="Partner with Seminarroom" description="Bring structured industry engagement to your institution." />
    </>
  );
}
