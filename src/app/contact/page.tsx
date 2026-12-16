import { Suspense } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { createMetadata } from "@/lib/seo";
import { site } from "@/content/site";

export const metadata = createMetadata({
  title: "Contact",
  description: "Enquire about Seminarroom programs for institutions, students, experts, and corporate partners.",
  path: "/contact",
});

function isPlaceholder(value: string) {
  return !value || value.includes("[") || value.toLowerCase().includes("placeholder");
}

export default function ContactPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Contact" }]}
        eyebrow="Contact"
        title="Tell us how we can help"
        description="Share a few details and the right Seminarroom team will respond."
      />
      <Section variant="muted" size="lg">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <dl className="space-y-4 text-ink-muted">
              {!isPlaceholder(site.contact.email) ? (
                <div>
                  <dt className="text-sm font-semibold text-ink">Email</dt>
                  <dd>{site.contact.email}</dd>
                </div>
              ) : null}
              {!isPlaceholder(site.contact.phone) ? (
                <div>
                  <dt className="text-sm font-semibold text-ink">Phone</dt>
                  <dd>{site.contact.phone}</dd>
                </div>
              ) : null}
              {!isPlaceholder(site.contact.address) ? (
                <div>
                  <dt className="text-sm font-semibold text-ink">Office</dt>
                  <dd>{site.contact.address}</dd>
                </div>
              ) : null}
            </dl>
            <ul className="mt-6 flex flex-wrap gap-4 text-sm font-semibold">
              <li>
                <a
                  href={site.social.instagram}
                  className="text-brand-700 link-underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href={site.social.facebook}
                  className="text-brand-700 link-underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Facebook
                </a>
              </li>
            </ul>
          </div>
          <Card variant="elevated">
            <h2 className="text-xl font-semibold">Enquiry form</h2>
            <p className="mt-2 text-sm text-ink-muted">Fields marked * are required.</p>
            <div className="mt-6">
              <Suspense fallback={<p className="text-sm text-ink-muted">Loading form…</p>}>
                <EnquiryForm />
              </Suspense>
            </div>
          </Card>
        </div>
      </Section>
    </>
  );
}
