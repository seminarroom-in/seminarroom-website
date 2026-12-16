import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { LogoGrid } from "@/components/ui/LogoGrid";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpeakerCard } from "@/components/ui/SpeakerCard";
import { IconArrow, IconCheck } from "@/components/ui/icons";
import { EcosystemStack } from "@/components/infographics/EcosystemStack";
import { InfographicFrame } from "@/components/infographics/InfographicFrame";
import { ProcessSpine } from "@/components/infographics/ProcessSpine";
import { ProgramOrbit } from "@/components/infographics/ProgramOrbit";
import { CtaBand } from "@/components/sections/CtaBand";
import { ImpactStats } from "@/components/sections/ImpactStats";
import { createMetadata } from "@/lib/seo";
import { audiences } from "@/content/audiences";
import { ecosystemCaption, ecosystemSteps } from "@/content/ecosystem";
import { featureIcons } from "@/content/icons";
import { formats } from "@/content/formats";
import { institutionPartners, partnersDisclaimer } from "@/content/partners";
import { domains, processSteps, programs, whyUs } from "@/content/programs";
import { site } from "@/content/site";
import { speakers } from "@/content/speakers";
import { impactStats } from "@/content/stats";
import { successStories, testimonials } from "@/content/testimonials";

export const metadata = createMetadata({
  title: "Industry–Academia Programs for Higher Education",
  description: site.description,
  path: "/",
});

const heroStats = impactStats.slice(0, 4);
const featuredTestimonial = testimonials[0];
const secondaryTestimonial = testimonials[1];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden text-white">
        <Image
          src="/images/hero/hero.webp"
          alt="Students and industry professionals in a Seminarroom learning session"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-900/88 via-brand-900/72 to-brand-700/45" />
        <div aria-hidden className="absolute inset-0 bg-mesh opacity-70" />
        <div aria-hidden className="absolute inset-0 bg-grid-fade opacity-40" />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-canvas"
        />

        <div className="container-site relative grid min-h-[82vh] items-center gap-10 py-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              <span aria-hidden className="h-px w-6 bg-accent" />
              Seminarroom
            </p>
            <h1 className="mt-4 max-w-2xl font-display text-display-2xl font-bold text-white text-balance">
              Bridging industry and academia for limitless student futures
            </h1>
            <p className="mt-5 max-w-xl text-lg text-white/90 text-pretty">
              Curriculum-mapped industry exposure, corporate readiness programs, and AI training for
              placements—delivered with a network of practitioners institutions trust.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/contact?type=institution" size="lg" variant="primary" showArrow>
                Partner With Us
              </Button>
              <Button href="/programs" size="lg" variant="light">
                Explore Programs
              </Button>
            </div>
            <ul className="mt-8 space-y-2 text-sm text-white/90 lg:hidden">
              <li className="flex items-start gap-2">
                <IconCheck className="mt-0.5 h-4 w-4 text-accent" />
                Industry-aligned education for campuses
              </li>
              <li className="flex items-start gap-2">
                <IconCheck className="mt-0.5 h-4 w-4 text-accent" />
                Expert-led sessions and skill programs
              </li>
              <li className="flex items-start gap-2">
                <IconCheck className="mt-0.5 h-4 w-4 text-accent" />
                Placement-oriented AI training support
              </li>
            </ul>
            <div className="mt-8 grid grid-cols-2 gap-3 lg:hidden">
              {heroStats.map((stat) => (
                <div key={stat.label} className="glass-card rounded-2xl px-3 py-3">
                  <p className="font-display text-lg font-bold text-brand-900">{stat.value}</p>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden lg:col-span-5 lg:block">
            <div className="glass-card relative overflow-hidden rounded-3xl p-7 shadow-elevated">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Our promise</p>
              <p className="mt-3 font-display text-display-sm font-bold text-brand-900 text-balance">
                {site.tagline}
              </p>
              <ul className="mt-6 space-y-3 text-sm text-ink-muted">
                <li className="flex gap-2">
                  <IconCheck className="mt-0.5 h-4 w-4 text-brand-700" />
                  Industry-aligned education for campuses
                </li>
                <li className="flex gap-2">
                  <IconCheck className="mt-0.5 h-4 w-4 text-brand-700" />
                  Expert-led sessions and skill programs
                </li>
                <li className="flex gap-2">
                  <IconCheck className="mt-0.5 h-4 w-4 text-brand-700" />
                  Placement-oriented AI training support
                </li>
              </ul>
              <div className="mt-7 grid grid-cols-2 gap-3">
                {heroStats.map((stat) => (
                  <div key={stat.label} className="rounded-2xl border border-border bg-surface/80 px-3 py-3">
                    <p className="font-display text-xl font-bold text-brand-700">{stat.value}</p>
                    <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Audience cards */}
      <Section variant="canvas" size="lg">
        <Reveal>
          <SectionHeading
            eyebrow="Who we serve"
            title="Built for campuses, students, and industry professionals"
            description="Seminarroom connects higher education institutions with industry professionals who impart skills aligned with real workplace needs."
          />
        </Reveal>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {audiences.map((audience, index) => (
            <Reveal key={audience.href} delay={0.08 * index}>
              <Card interactive className="h-full">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  0{index + 1}
                </p>
                <h3 className="mt-3 font-display text-display-sm font-bold text-brand-900">
                  {audience.title}
                </h3>
                <p className="mt-3 text-ink-muted">{audience.description}</p>
                <p className="mt-4 text-sm font-semibold text-brand-900">{audience.outcome}</p>
                <Link
                  href={audience.href}
                  className="mt-6 inline-flex items-center gap-1.5 font-semibold text-brand-700 link-underline"
                >
                  Learn more
                  <IconArrow className="h-4 w-4" />
                </Link>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ProgramOrbit */}
      <Section variant="muted" size="lg">
        <Reveal>
          <SectionHeading
            eyebrow="Our offerings"
            title="Programs built for institutions and student careers"
            description="Three flagship pathways—plus flexible delivery formats that fit academic calendars."
          />
        </Reveal>
        <Reveal delay={0.1} className="mt-10">
          <ProgramOrbit programs={programs} />
        </Reveal>
      </Section>

      {/* EcosystemStack */}
      <Section variant="canvas" size="lg">
        <Reveal>
          <SectionHeading
            eyebrow="Who we are"
            title="An industry–academia ecosystem"
            description={ecosystemCaption}
          />
        </Reveal>
        <Reveal delay={0.1} className="mt-10">
          <InfographicFrame tone="tint">
            <EcosystemStack items={ecosystemSteps} />
          </InfographicFrame>
        </Reveal>
      </Section>

      {/* Formats */}
      <Section variant="muted" size="md">
        <Reveal>
          <SectionHeading
            eyebrow="Delivery formats"
            title="Flexible formats for academic calendars"
            description="Certificate, Workshop, Seminar, FDP, and Guest Lecture—without a maze of extra pages."
          />
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {formats.map((format, index) => (
            <Reveal key={format.id} delay={0.05 * index}>
              <Card className="h-full !p-5">
                <p className="font-display font-semibold text-brand-900">{format.label}</p>
                <p className="mt-2 text-sm text-ink-muted">{format.definition}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ProcessSpine */}
      <Section variant="canvas" size="lg">
        <Reveal>
          <SectionHeading
            eyebrow="How it works"
            title="From curriculum mapping to career readiness"
          />
        </Reveal>
        <Reveal delay={0.1} className="mt-10">
          <ProcessSpine steps={processSteps} />
        </Reveal>
      </Section>

      {/* Why + Domains frame */}
      <Section variant="muted" size="lg">
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <Reveal>
              <SectionHeading eyebrow="Why Seminarroom" title="Designed for academic reality" />
            </Reveal>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {whyUs.map((item, index) => {
                const icon = featureIcons[index % featureIcons.length];
                return (
                  <Reveal key={item.title} delay={0.05 * index}>
                    <Card interactive className="h-full !p-5">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft">
                        <Image src={icon.src} alt="" width={28} height={28} className="h-7 w-7" />
                      </div>
                      <h3 className="mt-4 text-base font-semibold text-brand-900">{item.title}</h3>
                      <p className="mt-2 text-sm text-ink-muted">{item.body}</p>
                    </Card>
                  </Reveal>
                );
              })}
            </div>
          </div>
          <div>
            <Reveal>
              <SectionHeading eyebrow="Domains" title="Programs across academic streams" />
            </Reveal>
            <Reveal delay={0.1} className="mt-8">
              <InfographicFrame tone="tint" className="!p-5 sm:!p-6">
                <ul className="flex flex-wrap gap-2">
                  {domains.map((domain) => (
                    <li key={domain}>
                      <Link
                        href="/programs"
                        className="inline-flex rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium text-brand-900 shadow-soft transition-all duration-300 ease-smooth hover:-translate-y-0.5 hover:border-brand-700/30 hover:shadow-card"
                      >
                        {domain}
                      </Link>
                    </li>
                  ))}
                </ul>
              </InfographicFrame>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Metrics via MetricGlance */}
      <ImpactStats />

      {/* Partners */}
      <Section variant="canvas" size="lg">
        <Reveal>
          <SectionHeading
            eyebrow="Partners"
            title="Trusted by institutions across India"
            description="A partial view of the campuses we work with."
          />
        </Reveal>
        <Reveal delay={0.1} className="mt-10">
          <LogoGrid logos={institutionPartners.slice(0, 12)} />
        </Reveal>
        <p className="mt-4 text-sm text-ink-muted">{partnersDisclaimer}</p>
        <Button href="/partners" variant="tertiary" showArrow className="mt-6">
          View partners
        </Button>
      </Section>

      {/* Speakers */}
      <Section variant="muted" size="lg">
        <Reveal>
          <SectionHeading
            eyebrow="Previous speakers"
            title="Industry professionals who have engaged with our programs"
            description="Speakers listed here are previous guests and collaborators—not permanent faculty."
          />
        </Reveal>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {speakers
            .filter((s) => s.image)
            .slice(0, 8)
            .map((speaker, index) => (
              <Reveal key={speaker.name} as="li" delay={0.05 * index}>
                <SpeakerCard speaker={speaker} />
              </Reveal>
            ))}
        </ul>
      </Section>

      {/* Stories */}
      <Section variant="canvas" size="lg">
        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal>
            <SectionHeading eyebrow="Success stories" title="Internship pathways facilitated" />
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {successStories.slice(0, 4).map((story) => (
                <Card as="li" key={`${story.name}-${story.internship}`} className="!p-5">
                  <p className="font-semibold text-brand-900">{story.name}</p>
                  <p className="mt-2 text-sm text-ink-muted">{story.college}</p>
                  <p className="mt-3 text-sm">
                    <span className="font-semibold">Internship:</span> {story.internship}
                  </p>
                </Card>
              ))}
            </ul>
            <Button href="/success-stories" variant="tertiary" showArrow className="mt-6">
              All success stories
            </Button>
          </Reveal>

          <Reveal delay={0.1}>
            <SectionHeading eyebrow="Testimonials" title="What campuses say" />
            <Card variant="accent" className="mt-8">
              {featuredTestimonial.image ? (
                <div className="relative mb-5 h-16 w-16 overflow-hidden rounded-2xl bg-surface">
                  <Image
                    src={featuredTestimonial.image}
                    alt={featuredTestimonial.name}
                    fill
                    sizes="64px"
                    className="object-cover object-top"
                  />
                </div>
              ) : null}
              <blockquote className="text-lg text-brand-900 text-pretty">
                “{featuredTestimonial.quote}”
              </blockquote>
              <p className="mt-5 font-semibold text-brand-900">{featuredTestimonial.name}</p>
              <p className="text-sm text-ink-muted">{featuredTestimonial.role}</p>
            </Card>
            {secondaryTestimonial ? (
              <Card className="mt-4 !p-5">
                <div className="flex gap-4">
                  {secondaryTestimonial.image ? (
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-surface-2">
                      <Image
                        src={secondaryTestimonial.image}
                        alt={secondaryTestimonial.name}
                        fill
                        sizes="56px"
                        className="object-cover object-top"
                      />
                    </div>
                  ) : null}
                  <div>
                    <blockquote className="text-sm text-ink text-pretty">
                      “{secondaryTestimonial.quote.slice(0, 160)}…”
                    </blockquote>
                    <p className="mt-3 text-sm font-semibold">{secondaryTestimonial.name}</p>
                    <p className="text-xs text-ink-muted">{secondaryTestimonial.role}</p>
                  </div>
                </div>
              </Card>
            ) : null}
          </Reveal>
        </div>
      </Section>

      <CtaBand
        title="Ready to bring industry into your classrooms?"
        description="Partner with Seminarroom for curriculum-aligned sessions, readiness programs, and AI training for placements."
      />
    </>
  );
}
