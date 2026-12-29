import { cn } from "@/lib/cn";

type IconProps = {
  className?: string;
};

export function IconArrow({ className }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden className={cn("shrink-0", className)}>
      <path
        d="M3.5 8h9M8.5 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconSearch({ className }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden className={cn("shrink-0", className)}>
      <path
        d="M7 11.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9ZM10.5 10.5l3 3"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconCheck({ className }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden className={cn("shrink-0", className)}>
      <path
        d="M3.5 8.5 6.5 11.5 12.5 4.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconChevron({ className }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden className={cn("shrink-0", className)}>
      <path
        d="M4.5 6 8 9.5 11.5 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Line icons that share one 16px frame and stroke. */
function lineIcon(d: string) {
  return function LineIcon({ className }: IconProps) {
    return (
      <svg viewBox="0 0 16 16" fill="none" aria-hidden className={cn("shrink-0", className)}>
        <path d={d} stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  };
}

export const IconCalendar = lineIcon("M4 3.75h8A1.25 1.25 0 0 1 13.25 5v7A1.25 1.25 0 0 1 12 13.25H4A1.25 1.25 0 0 1 2.75 12V5A1.25 1.25 0 0 1 4 3.75ZM2.75 7h10.5M5.5 2.25V5M10.5 2.25V5");
export const IconProgramme = lineIcon("M1.5 6.25 8 3.25l6.5 3L8 9.25l-6.5-3ZM4 7.5v3.25c1 1 2.4 1.5 4 1.5s3-.5 4-1.5V7.5M14.5 6.25V10");
export const IconCopy = lineIcon("M7 5.75h5.25a1 1 0 0 1 1 1V12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V6.75a1 1 0 0 1 1-1ZM10 5.75V4a1 1 0 0 0-1-1H3.75a1 1 0 0 0-1 1v5.25a1 1 0 0 0 1 1H6");
