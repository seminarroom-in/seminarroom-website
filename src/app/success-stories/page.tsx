import Image from "next/image";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { InternshipStoryCard } from "@/components/stories/InternshipStoryCard";
import { StoryJumpNav } from "@/components/stories/StoryJumpNav";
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

const campusCount = new Set(successStories.map((story) => story.college.split("(")[0].trim())).size;
const companyCount = new Set(successStories.map((story) => story.internship)).size;

export default function SuccessStoriesPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden text-white">
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-br from-brand-950 via-brand-800 to-brand-600"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border border-white/10"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-4 top-10 h-40 w-40 rounded-full border border-accent/25"
        />
        <div className="relative">
          <Breadcrumbs items={[{ label: "Success Stories" }]} tone="light" />
          <div className="container-site pb-12 pt-2 md:pb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Success stories</p>
            <h1 className="mt-3 max-w-3xl font-display text-display-xl font-bold text-white text-balance">
              Student success stories
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-white/85 sm:text-base">
              Seminarroom has facilitated internship opportunities for these students across diverse companies.
            </p>
            <div className="mt-6">
              <StoryJumpNav tone="hero" />
            </div>
            <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { value: `${successStories.length}`, label: "Internships" },
                { value: `${campusCount}`, label: "Campuses" },
                { value: `${companyCount}`, label: "Companies" },
                { value: `${facultyTestimonials.length}`, label: "Faculty voices" },
              ].map((stat) => (
                <li
                  key={stat.label}
                  className="rounded-2xl border border-white/15 bg-white/10 px-3 py-3 backdrop-blur-sm"
                >
                  <p className="font-display text-lg font-bold text-white md:text-xl">{stat.value}</p>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/70">
                    {stat.label}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="sticky top-16 z-40 border-b border-border bg-canvas/90 py-3 backdrop-blur-md md:top-[4.5rem]">
        <div className="container-site">
          <StoryJumpNav tone="bar" />
        </div>
      </div>

      <Section id="internships" variant="surface" size="lg" className="scroll-mt-32">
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

      <Section id="student-voices" variant="muted" size="lg" className="scroll-mt-32">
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

      <Section id="faculty-voices" variant="tint" size="lg" className="scroll-mt-32">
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
