import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { createMetadata } from "@/lib/seo";
import { site } from "@/content/site";

export const metadata = createMetadata({
  title: "Privacy Policy",
  description: "How Seminarroom handles personal information submitted through the corporate website.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Privacy Policy" }]}
        title="Privacy Policy"
        description="Draft for client and legal review. This page describes high-level practices for the corporate website."
      />
      <Section variant="canvas" size="lg">
        <div className="mx-auto max-w-3xl space-y-6 text-base leading-relaxed text-ink-muted">
          <p>
            {site.legalName} (“Seminarroom”, “we”) operates {site.url}. When you submit an enquiry, we
            collect the information you provide (such as name, email, phone, organisation, and message) to
            respond to your request.
          </p>
          <h2 className="font-display text-display-sm font-bold text-brand-900">What we collect</h2>
          <p>
            Enquiry form fields, technical logs needed to operate the site, and analytics events if a tag
            manager is enabled. We do not ask for unnecessary personal data.
          </p>
          <h2 className="font-display text-display-sm font-bold text-brand-900">How we use information</h2>
          <p>
            To respond to enquiries, improve the website, and meet legitimate operational or legal needs.
            We do not sell personal information.
          </p>
          <h2 className="font-display text-display-sm font-bold text-brand-900">Sharing</h2>
          <p>
            Service providers that host the site, deliver email, or process form webhooks may process data
            on our behalf under contractual controls.
          </p>
          <h2 className="font-display text-display-sm font-bold text-brand-900">Retention & rights</h2>
          <p>
            We retain enquiry records only as long as needed for follow-up and record-keeping. Depending on
            applicable Indian law (including the Digital Personal Data Protection Act, 2023, where relevant),
            you may have rights to access, correction, or erasure—contact us through the Contact page once
            finals are published.
          </p>
          <h2 className="font-display text-display-sm font-bold text-brand-900">Updates</h2>
          <p>We may update this policy; the revised version will appear on this page.</p>
        </div>
      </Section>
    </>
  );
}
