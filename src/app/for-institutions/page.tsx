import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { LogoGrid } from "@/components/ui/LogoGrid";
import { LogoMarquee } from "@/components/ui/LogoMarquee";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBand } from "@/components/sections/CtaBand";
import { ImpactStats } from "@/components/sections/ImpactStats";
import { EcosystemStack } from "@/components/infographics/EcosystemStack";
import { ProcessSpine } from "@/components/infographics/ProcessSpine";
import { createMetadata } from "@/lib/seo";
import { ecosystemCaption, ecosystemSteps } from "@/content/ecosystem";
import { formats } from "@/content/formats";
import { institutionPartners, partnersDisclaimer } from "@/content/partners";
import { processSteps, programs } from "@/content/programs";

export const metadata = createMetadata({
  title: "For Institutions",
  description:
    "Partner with Seminarroom for curriculum-aligned industry engagement, readiness programs, and AI training that strengthen student employability.",
  path: "/for-institutions",
});

export default function ForInstitutionsPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "For Institutions" }]}
        eyebrow="For institutions"
        title="Make industry relevance a campus operating advantage"
        description="Curriculum-aligned industry exposure, readiness programs, and AI training—without adding operational complexity to academic teams."
        actions={
          <>
            <Button href="/contact?type=institution" showArrow>
              Partner With Us
            </Button>
            <Button href="/programs" variant="light">
              Explore programs
            </Button>
          </>
        }
      />

      <Section variant="muted" size="lg">
        <Reveal>
          <SectionHeading
            eyebrow="How we work"
            title="Industry into the classroom, end to end"
            description={ecosystemCaption}
          />
        </Reveal>
        <Reveal delay={0.08} className="mt-8">
          <EcosystemStack items={ecosystemSteps} />
        </Reveal>
      </Section>

      <Section variant="canvas" size="lg">
        <Reveal>
          <SectionHeading
            eyebrow="Programs"
            title="Pathways for your campus"
            description="Choose a flagship program, then deliver it in the format that fits your academic calendar."
          />
        </Reveal>
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {programs.map((program, index) => (
            <Reveal key={program.slug} as="li" delay={0.06 * index}>
              <Card interactive className="flex h-full flex-col">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                  {program.shortName}
                </p>
                <h3 className="mt-2 text-xl font-semibold text-brand-900">{program.name}</h3>
                <p className="mt-3 flex-1 text-sm text-ink-muted">{program.summary}</p>
                <Button href={program.href} variant="tertiary" showArrow className="mt-6">
                  Learn more
                </Button>
              </Card>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section variant="muted" size="lg">
        <Reveal>
          <SectionHeading
            eyebrow="Delivery"
            title="Formats that fit academic operations"
            description="Available across programs—no separate landing pages required."
          />
        </Reveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {formats.map((format, index) => (
            <Reveal key={format.id} delay={0.04 * (index % 4)}>
              <Card className="h-full !p-5">
                <p className="font-semibold text-brand-900">{format.label}</p>
                <p className="mt-2 text-sm text-ink-muted">{format.definition}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section variant="canvas" size="lg">
        <Reveal>
          <SectionHeading
            eyebrow="Partnership"
            title="From mapping to readiness"
            description="A coordinated path from academic requirements to certified, career-oriented outcomes."
          />
        </Reveal>
        <Reveal delay={0.08} className="mt-8">
          <ProcessSpine steps={processSteps} />
        </Reveal>
      </Section>

      <Section variant="muted" size="sm">
        <LogoMarquee logos={institutionPartners} />
      </Section>

      <Section variant="canvas" size="lg">
        <Reveal>
          <SectionHeading
            eyebrow="Partners"
            title="Partner institutions"
            description="A partial view of campuses that collaborate with Seminarroom."
          />
        </Reveal>
        <Reveal delay={0.08} className="mt-8">
          <LogoGrid logos={institutionPartners} />
        </Reveal>
        <p className="mt-6 text-sm text-ink-muted">{partnersDisclaimer}</p>
        <Button href="/partners" variant="tertiary" showArrow className="mt-4">
          View all partners
        </Button>
      </Section>

      <ImpactStats />

      <CtaBand
        title="Book an institutional consultation"
        description="Tell us about your campus, cohort, and academic goals."
        primaryHref="/contact?type=institution"
        primaryLabel="Partner With Us"
        secondaryHref="/programs"
        secondaryLabel="Explore programs"
      />
    </>
  );
}
