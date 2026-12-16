import { cn } from "@/lib/cn";
import { InfographicFrame } from "@/components/infographics/InfographicFrame";

type Stat = {
  value: string;
  label: string;
};

export function MetricGlance({
  stats,
  className,
  tone = "tint",
}: {
  stats: readonly Stat[];
  className?: string;
  tone?: "surface" | "tint" | "brand";
}) {
  return (
    <InfographicFrame tone={tone} className={className}>
      <ul
        className={cn(
          "grid grid-cols-2 gap-y-8 md:grid-cols-3",
          stats.length >= 6 && "lg:grid-cols-6",
        )}
      >
        {stats.map((stat, index) => (
          <li
            key={stat.label}
            className={cn(
              "px-2 text-center lg:px-3",
              index > 0 && "lg:border-l lg:border-border-strong/40",
              tone === "brand" && index > 0 && "lg:border-white/15",
            )}
          >
            <p
              className={cn(
                "font-display text-display-sm font-bold md:text-display-md",
                tone === "brand" ? "text-accent" : "text-brand-700",
              )}
            >
              {stat.value}
            </p>
            <p
              className={cn(
                "mt-2 text-[11px] font-semibold uppercase tracking-[0.14em] md:text-xs",
                tone === "brand" ? "text-white/70" : "text-ink-muted",
              )}
            >
              {stat.label}
            </p>
          </li>
        ))}
      </ul>
    </InfographicFrame>
  );
}
