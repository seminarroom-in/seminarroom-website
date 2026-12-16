import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { createMetadata } from "@/lib/seo";
import { site } from "@/content/site";

export const metadata = createMetadata({
  title: "Terms and Conditions",
  description: "Terms of use for the Seminarroom corporate website.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Terms and Conditions" }]}
        title="Terms and Conditions"
        description="Draft for client and legal review covering use of this corporate website."
      />
      <Section variant="canvas" size="lg">
        <div className="mx-auto max-w-3xl space-y-6 text-base leading-relaxed text-ink-muted">
          <p>
            By using {site.url}, you agree to these terms. The site provides general information about
            Seminarroom programs and is not an LMS, admissions portal, or contractual offer by itself.
          </p>
          <h2 className="font-display text-display-sm font-bold text-brand-900">Information accuracy</h2>
          <p>
            Program descriptions and impact statistics are provided in good faith. Approximate outcome
            figures are illustrative and not guarantees of employment or compensation.
          </p>
          <h2 className="font-display text-display-sm font-bold text-brand-900">Acceptable use</h2>
          <p>
            Do not misuse forms, attempt unauthorized access, scrape the site in a way that harms service
            availability, or submit unlawful content.
          </p>
          <h2 className="font-display text-display-sm font-bold text-brand-900">Intellectual property</h2>
          <p>
            Branding, copy, and site design are owned by {site.legalName} or its licensors. Partner logos
            remain the property of their respective owners.
          </p>
          <h2 className="font-display text-display-sm font-bold text-brand-900">Contact</h2>
          <p>
            Questions about these terms can be sent through the Contact page once public contact details
            are finalized.
          </p>
        </div>
      </Section>
    </>
  );
}
