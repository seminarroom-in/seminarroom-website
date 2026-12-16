import Image from "next/image";
import type { PartnerLogo } from "@/content/partners";

export function LogoMarquee({ logos }: { logos: PartnerLogo[] }) {
  const loop = [...logos, ...logos];
  return (
    <div className="relative overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <ul className="flex w-max animate-marquee gap-8 motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:w-full motion-reduce:justify-center">
        {loop.map((logo, index) => (
          <li
            key={`${logo.name}-${index}`}
            className="flex h-16 w-36 shrink-0 items-center justify-center rounded-2xl border border-border bg-surface px-4 shadow-soft"
          >
            <Image
              src={logo.src}
              alt={logo.alt}
              width={120}
              height={48}
              className="h-8 w-auto max-w-full object-contain"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
