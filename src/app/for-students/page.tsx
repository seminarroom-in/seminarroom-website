import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { CtaBand } from "@/components/sections/CtaBand";
import { createMetadata } from "@/lib/seo";
import { programs } from "@/content/programs";

export const metadata = createMetadata({
  title: "For Students",
  description:
    "Explore Seminarroom programs for industry exposure, corporate readiness, and AI training for placements.",
  path: "/for-students",
});

export default function ForStudentsPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "For Students" }]}
        eyebrow="For students"
        title="Build exposure, skills, and placement confidence"
        description="From expert sessions and readiness courses to AI training for placements—Seminarroom helps you connect classroom learning with industry practice."
        actions={
          <>
            <Button href="/programs/ai-training-for-placements" showArrow>
              AI Training for Placements
            </Button>
            <Button href="/success-stories" variant="secondary">
              Success stories
            </Button>
          </>
        }
      />
      <Section variant="muted" size="lg">
        <div className="grid gap-5 md:grid-cols-3">
          {programs.map((program) => (
            <Card key={program.slug} interactive className="flex h-full flex-col">
              <h2 className="text-xl font-semibold">{program.name}</h2>
              <p className="mt-3 text-ink-muted">{program.summary}</p>
              <Button href={program.href} variant="tertiary" showArrow className="mt-auto pt-6">
                Learn more
              </Button>
            </Card>
          ))}
        </div>
      </Section>
      <CtaBand
        title="Have a question about programs?"
        primaryHref="/contact?type=student"
        primaryLabel="Enquire now"
        secondaryHref="/programs"
        secondaryLabel="Browse programs"
      />
    </>
  );
}
