import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";

type Props = {
  title: string;
  description?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
};

export function CtaBand({
  title,
  description,
  primaryHref = "/contact?type=institution",
  primaryLabel = "Partner With Us",
  secondaryHref = "/programs",
  secondaryLabel = "Explore Programs",
}: Props) {
  return (
    <Section variant="canvas" size="md">
      <div className="surface-grain relative overflow-hidden rounded-3xl bg-brand-900 px-6 py-14 text-center text-white shadow-elevated sm:px-12 sm:py-16">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-mesh opacity-80" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:36px_36px] opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[60%] -translate-x-1/2 rounded-full bg-accent/25 blur-3xl"
        />

        <div className="relative mx-auto max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/80 backdrop-blur">
            <span aria-hidden className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
            Ready when you are
          </span>
          <h2 className="mt-5 font-display text-display-lg font-bold text-white text-balance sm:text-display-xl">
            {title}
          </h2>
          {description ? (
            <p className="mx-auto mt-5 max-w-2xl text-base text-white/80 sm:text-lg text-pretty">{description}</p>
          ) : null}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button href={primaryHref} size="lg" variant="primary" showArrow>
              {primaryLabel}
            </Button>
            {secondaryHref ? (
              <Button href={secondaryHref} size="lg" variant="light">
                {secondaryLabel}
              </Button>
            ) : null}
          </div>
        </div>
      </div>
    </Section>
  );
}
