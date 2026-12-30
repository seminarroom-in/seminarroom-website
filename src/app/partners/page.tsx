import { PageHeader } from "@/components/ui/PageHeader";
import { LogoGrid } from "@/components/ui/LogoGrid";
import { LogoMarquee } from "@/components/ui/LogoMarquee";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBand } from "@/components/sections/CtaBand";
import { createMetadata } from "@/lib/seo";
import {
  corporatePartners,
  institutionPartners,
  partnersDisclaimer,
} from "@/content/partners";

export const metadata = createMetadata({
  title: "Partners",
  description: "Institutions and corporate associations that collaborate with Seminarroom.",
  path: "/partners",
});

export default function PartnersPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Partners" }]}
        eyebrow="Partners"
        title="Institutions and industry associations"
        description="Partial lists drawn from Seminarroom’s existing website collaterals. Logos shown with consent."
      />
      <Section variant="canvas" size="sm">
        <LogoMarquee logos={institutionPartners} />
      </Section>
      <Section variant="muted" size="lg">
        <SectionHeading title="Partner institutions" />
        <div className="mt-8">
          <LogoGrid logos={institutionPartners} />
        </div>
        <SectionHeading className="mt-14" title="Corporate associations" />
        <div className="mt-8">
          <LogoGrid logos={corporatePartners} columnsClassName="grid-cols-2 sm:grid-cols-3 lg:grid-cols-5" />
        </div>
        <p className="mt-6 text-sm text-ink-muted">{partnersDisclaimer}</p>
      </Section>
      <CtaBand title="Explore a partnership" primaryHref="/contact?type=institution" />
    </>
  );
}
