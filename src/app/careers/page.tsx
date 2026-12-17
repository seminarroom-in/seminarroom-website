import { OpportunitiesPanel } from "@/components/careers/OpportunitiesPanel";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHeader } from "@/components/ui/PageHeader";
import { createMetadata } from "@/lib/seo";
import { fetchOpportunities } from "@/lib/opportunities";

export const metadata = createMetadata({
  title: "Career opportunities",
  description:
    "Explore upcoming trainer opportunities with Seminarroom and apply to bring industry learning to campus.",
  path: "/careers",
});

export default async function CareersPage() {
  const { items, unavailable } = await fetchOpportunities();

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Career opportunities" }]}
        eyebrow="Work with Seminarroom"
        title="Career opportunities."
        description="Help students connect classroom learning with industry practice. Explore upcoming trainer engagements and apply for a role that fits your expertise."
      />
      <OpportunitiesPanel items={items} unavailable={unavailable} />
      <CtaBand
        title="Prefer to join the expert network first?"
        description="Tell us about your practice and we’ll match you to future campus engagements."
        primaryHref="/contact?type=expert"
        primaryLabel="Apply to engage"
        secondaryHref="/for-experts"
        secondaryLabel="For industry experts"
      />
    </>
  );
}
