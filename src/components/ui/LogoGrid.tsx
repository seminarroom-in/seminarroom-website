import Image from "next/image";
import type { PartnerLogo } from "@/content/partners";
import { cn } from "@/lib/cn";

type Props = {
  logos: PartnerLogo[];
  columnsClassName?: string;
};

export function LogoGrid({
  logos,
  columnsClassName = "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5",
}: Props) {
  return (
    <ul className={cn("grid gap-4", columnsClassName)}>
      {logos.map((logo) => (
        <li
          key={logo.name}
          className="flex min-h-24 items-center justify-center rounded-2xl border border-border bg-surface px-4 py-5 shadow-soft transition-all duration-300 ease-smooth hover:-translate-y-0.5 hover:shadow-card"
        >
          <Image
            src={logo.src}
            alt={logo.alt}
            width={160}
            height={64}
            className="h-10 w-auto max-w-full object-contain sm:h-12"
          />
        </li>
      ))}
    </ul>
  );
}
