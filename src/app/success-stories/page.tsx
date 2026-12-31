import Image from "next/image";
import { InternshipStoryCard } from "@/components/stories/InternshipStoryCard";
import { StoryJumpNav } from "@/components/stories/StoryJumpNav";
import { BrandBanner } from "@/components/ui/BrandBanner";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBand } from "@/components/sections/CtaBand";
import { createMetadata } from "@/lib/seo";
import {
  facultyTestimonials,
  studentTestimonials,
  successStories,
} from "@/content/testimonials";

export const metadata = createMetadata({
  title: "Success Stories",
  description:
    "Internship pathways Seminarroom has facilitated, plus student and faculty voices from partner campuses.",
  path: "/success-stories",
});

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("");
}

export default function SuccessStoriesPage() {
  return (
    <>
      <BrandBanner
        crumbs={[{ label: "Success Stories" }]}
        eyebrow="Success stories"
        title="Student success stories"
        description="Seminarroom has facilitated internship opportunities for these students across diverse companies."
        actions={<StoryJumpNav />}
      />

      <Section id="internships" variant="surface" size="lg" className="scroll-mt-28">
        <Reveal>
          <SectionHeading
            eyebrow="Internships"
            title="Pathways facilitated across campuses"
            description="Published with consent. Outcomes reflect individual journeys and employer decisions—not guaranteed hiring results."
          />
        </Reveal>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {successStories.map((story, index) => (
            <Reveal
              key={`${story.name}-${story.internship}`}
              as="li"
              delay={0.04 * (index % 4)}
              className={
                index === successStories.length - 1
                  ? "md:col-span-2 md:mx-auto md:w-full md:max-w-[calc(50%-0.5rem)]"
                  : undefined
              }
            >
              <InternshipStoryCard story={story} />
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section id="student-voices" variant="muted" size="lg" className="scroll-mt-28">
        <Reveal>
          <SectionHeading
            eyebrow="Student voices"
            title="What students say"
            description="Course feedback from learners who completed Seminarroom sessions. These quotes are separate from the internship pathways above."
          />
        </Reveal>
        <ul className="mt-8 grid gap-4 lg:grid-cols-3">
          {studentTestimonials.map((item, index) => (
            <Reveal key={item.name} as="li" delay={0.08 * index}>
              <Card interactive className="flex h-full flex-col !p-6">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-100 font-display text-sm font-bold text-brand-700"
                  >
                    {initials(item.name)}
                  </span>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Student</p>
                </div>
                <p aria-hidden className="mt-4 font-display text-4xl leading-none text-accent">
                  “
                </p>
                <blockquote className="-mt-2 flex-1 text-sm text-ink-muted text-pretty">{item.quote}</blockquote>
                <div className="mt-5 border-t border-border pt-4">
                  <p className="font-semibold text-brand-900">{item.name}</p>
                  <p className="mt-1 text-sm text-ink-muted">{item.role}</p>
                </div>
              </Card>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section id="faculty-voices" variant="tint" size="lg" className="scroll-mt-28">
        <Reveal>
          <SectionHeading
            eyebrow="Faculty voices"
            title="What campuses say"
            description="Principals, directors, and campus leaders on Seminarroom’s industry–academia work. This section is faculty only."
          />
        </Reveal>
        <ul className="mt-8 grid gap-4 lg:grid-cols-2">
          {facultyTestimonials.map((item, index) => (
            <Reveal key={item.name} as="li" delay={0.08 * (index % 2)}>
              <Card interactive className="h-full !p-6">
                <div className="flex items-start gap-4">
                  {item.image ? (
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-surface-2">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="64px"
                        className="object-cover object-top"
                      />
                    </div>
                  ) : (
                    <span
                      aria-hidden
                      className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-brand-100 font-display font-bold text-brand-700"
                    >
                      {initials(item.name)}
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Faculty</p>
                    <p className="mt-1 font-semibold text-brand-900">{item.name}</p>
                    <p className="text-sm text-ink-muted">{item.role}</p>
                  </div>
                </div>
                <blockquote className="mt-5 text-sm text-ink text-pretty sm:text-base">“{item.quote}”</blockquote>
              </Card>
            </Reveal>
          ))}
        </ul>
        <div className="mt-8">
          <Button href="/contact?type=institution" showArrow>
            Partner With Us
          </Button>
        </div>
      </Section>

      <CtaBand title="Create the next success story on your campus" />
    </>
  );
}
