import Image from "next/image";
import type { SuccessStory } from "@/content/testimonials";
import { cn } from "@/lib/cn";

export function InternshipStoryCard({
  story,
  className,
}: {
  story: SuccessStory;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "group flex overflow-hidden rounded-2xl border border-border bg-surface shadow-soft transition-all duration-300 ease-smooth hover:-translate-y-0.5 hover:border-brand-700/25 hover:shadow-card",
        className,
      )}
    >
      <div className="relative h-[7.25rem] w-[7.25rem] shrink-0 bg-brand-100 sm:h-32 sm:w-32">
        <Image
          src={story.image}
          alt={`${story.name}, ${story.college}`}
          fill
          sizes="128px"
          className="object-cover object-top"
        />
      </div>
      <dl className="grid min-w-0 flex-1 grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3 gap-y-1.5 self-center p-4 text-sm">
        <dt className="font-semibold text-brand-700">Name:</dt>
        <dd className="truncate font-medium text-brand-900">{story.name}</dd>
        <dt className="font-semibold text-brand-700">College:</dt>
        <dd className="text-ink-muted text-pretty">{story.college}</dd>
        <dt className="font-semibold text-brand-700">Internship:</dt>
        <dd>
          <span className="inline-flex rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-semibold text-brand-900">
            {story.internship}
          </span>
        </dd>
      </dl>
    </article>
  );
}
