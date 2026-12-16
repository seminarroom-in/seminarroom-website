import Image from "next/image";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBand } from "@/components/sections/CtaBand";
import { createMetadata } from "@/lib/seo";
import { successStories, testimonials } from "@/content/testimonials";

export const metadata = createMetadata({
  title: "Success Stories",
  description:
    "Verified student internship pathways and testimonials from faculty and students who have engaged with Seminarroom.",
  path: "/success-stories",
});

export default function SuccessStoriesPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Success Stories" }]}
        eyebrow="Success stories"
        title="Internship pathways and campus voices"
        description="Published with consent. Outcomes reflect individual journeys and employer decisions."
      />
      <Section variant="muted" size="lg">
        <ul className="grid gap-4 md:grid-cols-2">
          {successStories.map((story) => (
            <Card as="li" key={`${story.name}-${story.internship}`} interactive>
              <h2 className="text-xl font-semibold">{story.name}</h2>
              <p className="mt-2 text-sm text-ink-muted">{story.college}</p>
              <p className="mt-3 text-sm">
                <span className="font-semibold">Internship:</span> {story.internship}
              </p>
            </Card>
          ))}
        </ul>
      </Section>
      <Section variant="canvas" size="lg">
        <SectionHeading title="Testimonials" />
        <ul className="mt-8 grid gap-5 lg:grid-cols-2">
          {testimonials.map((item) => (
            <Card as="li" key={item.name} interactive className="flex gap-5">
              {item.image ? (
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-surface-2">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="80px"
                    className="object-cover object-top"
                  />
                </div>
              ) : null}
              <div>
                <blockquote className="text-lg text-pretty">“{item.quote}”</blockquote>
                <p className="mt-4 font-semibold">{item.name}</p>
                <p className="text-sm text-ink-muted">
                  {item.role} · {item.type === "faculty" ? "Faculty" : "Student"}
                </p>
              </div>
            </Card>
          ))}
        </ul>
      </Section>
      <CtaBand title="Create the next success story on your campus" />
    </>
  );
}
