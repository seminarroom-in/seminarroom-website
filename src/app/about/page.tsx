import Image from "next/image";
import { BrandBanner } from "@/components/ui/BrandBanner";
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
import { founder } from "@/content/leadership";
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
      <BrandBanner
        crumbs={[{ label: "About Us" }]}
        eyebrow="About Seminarroom"
        title="Igniting student aspirations for limitless futures"
        description="Seminarroom facilitates the academic advancement of higher education institutions by connecting them with industry professionals who impart skills aligned with industry needs."
      />

      <Section variant="canvas" size="lg">
        <SectionHeading title="Our ecosystem" description={ecosystemCaption} />
        <InfographicFrame tone="tint" className="mt-6">
          <EcosystemStack items={ecosystemSteps} />
        </InfographicFrame>
      </Section>

      <Section variant="muted" size="lg">
        <SectionHeading
          title="Our approach"
          description="A practical operating model for industry–academia engagement."
        />
        <div className="mt-6">
          <ProcessSpine steps={processSteps} />
        </div>
      </Section>

      <Section variant="canvas" size="md">
        <SectionHeading title="Leadership" description="Founder and CEO of Seminarroom Education." />
        <Card className="mt-8 overflow-hidden !p-0 sm:flex">
          <div className="w-full shrink-0 self-start overflow-hidden bg-[#1e4ea3] sm:w-64 lg:w-72">
            <Image
              src={founder.image}
              alt={`${founder.name}, ${founder.role}`}
              width={520}
              height={604}
              sizes="(min-width: 1024px) 288px, (min-width: 640px) 256px, 100vw"
              className="h-auto w-full"
            />
          </div>
          <div className="flex flex-1 flex-col justify-center p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Founder & CEO</p>
            <h3 className="mt-2 font-display text-xl font-bold text-brand-900 sm:text-2xl">{founder.name}</h3>
            <p className="mt-1 text-sm text-ink-muted">{founder.role}</p>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base text-pretty">{founder.bio}</p>
          </div>
        </Card>
        <p className="mt-6 text-sm text-ink-muted">Legal entity: {site.legalName}.</p>
      </Section>

      <ImpactStats />
      <CtaBand title="Partner with Seminarroom" description="Bring structured industry engagement to your institution." />
    </>
  );
}
