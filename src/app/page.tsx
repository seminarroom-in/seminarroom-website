import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PartnerCarousel } from "@/components/ui/PartnerCarousel";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpeakerCard } from "@/components/ui/SpeakerCard";
import { IconArrow } from "@/components/ui/icons";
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
import { testimonials } from "@/content/testimonials";

export const metadata = createMetadata({
  title: "Industry–Academia Programs for Higher Education",
  description: site.description,
  path: "/",
});

const heroStats = impactStats.slice(0, 4);
const studentTestimonials = testimonials.filter((item) => item.type === "student");
const facultyTestimonials = testimonials.filter((item) => item.type === "faculty");
const featuredFaculty = facultyTestimonials[0];
const secondaryFaculty = facultyTestimonials[1];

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
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-900/70 via-brand-900/45 to-brand-900/20" />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-canvas"
        />

        <div className="container-site relative flex min-h-[68vh] flex-col justify-end py-16 md:min-h-[72vh] md:py-20">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Seminarroom</p>
            <h1 className="mt-3 font-display text-display-lg font-bold text-white text-balance md:text-display-xl">
              Industry into every classroom
            </h1>
            <p className="mt-3 max-w-md text-sm text-white/85 md:text-base">
              Programs that prepare freshers for the workplace.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/contact?type=institution" variant="primary" showArrow>
                Partner With Us
              </Button>
              <Button href="/programs" variant="light">
                Explore Programs
              </Button>
            </div>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {heroStats.map((stat) => (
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
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {audiences.map((audience, index) => (
            <Reveal key={audience.href} delay={0.08 * index}>
              <Card interactive className="h-full">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  0{index + 1}
                </p>
                <h3 className="mt-2 font-display text-lg font-bold text-brand-900">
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
        <Reveal delay={0.1} className="mt-6">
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
        <Reveal delay={0.1} className="mt-6">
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
            description="Certificate, Workshop, Seminar, FDP, Guest Lecture, Projects, and Professor of Practice—without a maze of extra pages."
          />
        </Reveal>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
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
        <Reveal delay={0.1} className="mt-6">
          <ProcessSpine steps={processSteps} />
        </Reveal>
      </Section>

      {/* Why + Domains frame */}
      <Section variant="muted" size="lg">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <Reveal>
              <SectionHeading eyebrow="Why Seminarroom" title="Designed for academic reality" />
            </Reveal>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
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
            <Reveal delay={0.1} className="mt-5">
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
        <Reveal delay={0.1} className="mt-6">
          <PartnerCarousel logos={institutionPartners} />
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
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
            <SectionHeading eyebrow="Students" title="What students say" />
            <ul className="mt-5 space-y-3">
              {studentTestimonials.map((item) => (
                <Card as="li" key={item.name} className="!p-5">
                  <p aria-hidden className="font-display text-3xl leading-none text-accent">
                    “
                  </p>
                  <blockquote className="mt-1 text-sm text-ink-muted text-pretty">{item.quote}</blockquote>
                  <p className="mt-4 font-semibold text-brand-900">{item.name}</p>
                  <p className="text-sm text-ink-muted">{item.role}</p>
                </Card>
              ))}
            </ul>
            <Button href="/success-stories" variant="tertiary" showArrow className="mt-6">
              All success stories
            </Button>
          </Reveal>

          <Reveal delay={0.1}>
            <SectionHeading eyebrow="Faculty" title="What campuses say" />
            {featuredFaculty ? (
              <Card variant="accent" className="mt-5">
                {featuredFaculty.image ? (
                  <div className="relative mb-5 h-16 w-16 overflow-hidden rounded-2xl bg-surface">
                    <Image
                      src={featuredFaculty.image}
                      alt={featuredFaculty.name}
                      fill
                      sizes="64px"
                      className="object-cover object-top"
                    />
                  </div>
                ) : null}
                <blockquote className="text-base text-brand-900 text-pretty">
                  “{featuredFaculty.quote}”
                </blockquote>
                <p className="mt-5 font-semibold text-brand-900">{featuredFaculty.name}</p>
                <p className="text-sm text-ink-muted">{featuredFaculty.role}</p>
              </Card>
            ) : null}
            {secondaryFaculty ? (
              <Card className="mt-4 !p-5">
                <div className="flex gap-4">
                  {secondaryFaculty.image ? (
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-surface-2">
                      <Image
                        src={secondaryFaculty.image}
                        alt={secondaryFaculty.name}
                        fill
                        sizes="56px"
                        className="object-cover object-top"
                      />
                    </div>
                  ) : null}
                  <div>
                    <blockquote className="text-sm text-ink text-pretty">
                      “{secondaryFaculty.quote.slice(0, 160)}…”
                    </blockquote>
                    <p className="mt-3 text-sm font-semibold">{secondaryFaculty.name}</p>
                    <p className="text-xs text-ink-muted">{secondaryFaculty.role}</p>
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
