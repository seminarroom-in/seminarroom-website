import Image from "next/image";
import type { Speaker } from "@/content/speakers";
import { Card } from "@/components/ui/Card";

export function SpeakerCard({ speaker }: { speaker: Speaker }) {
  const initials = speaker.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("");

  return (
    <Card as="article" interactive className="flex h-full items-start gap-4 !p-4 sm:!p-5">
      {speaker.image ? (
        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-surface-2 sm:h-16 sm:w-16">
          <Image
            src={speaker.image}
            alt={speaker.name}
            fill
            sizes="64px"
            className="object-cover object-top"
          />
        </div>
      ) : (
        <div
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-brand-100 font-display text-sm font-bold text-brand-700 sm:h-16 sm:w-16"
          aria-hidden
        >
          {initials}
        </div>
      )}
      <div className="min-w-0 pt-0.5">
        <p className="font-display text-sm font-semibold leading-snug text-brand-900 sm:text-base">
          {speaker.name}
        </p>
        <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">{speaker.role}</p>
      </div>
    </Card>
  );
}
