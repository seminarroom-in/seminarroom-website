import { impactStats } from "@/content/stats";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { MetricGlance } from "@/components/infographics/MetricGlance";
import { cn } from "@/lib/cn";

export function ImpactStats({
  eyebrow = "By the numbers",
  title = "Impact that institutions trust",
  showHeading = true,
}: {
  eyebrow?: string;
  title?: string;
  showHeading?: boolean;
}) {
  return (
    <Section variant="muted" size="md">
      {showHeading ? <SectionHeading eyebrow={eyebrow} title={title} /> : null}
      <Reveal className={cn(showHeading && "mt-10")}>
        <MetricGlance stats={impactStats} tone="tint" />
      </Reveal>
    </Section>
  );
}
