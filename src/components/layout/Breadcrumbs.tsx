import Link from "next/link";
import { cn } from "@/lib/cn";

type Crumb = { label: string; href?: string };

export function Breadcrumbs({
  items,
  tone = "default",
}: {
  items: Crumb[];
  tone?: "default" | "light";
}) {
  const light = tone === "light";
  return (
    <nav aria-label="Breadcrumb" className="container-site pt-4">
      <ol
        className={cn(
          "flex flex-wrap items-center gap-2 text-sm",
          light ? "text-white/70" : "text-ink-muted",
        )}
      >
        <li>
          <Link
            href="/"
            className={cn(light ? "hover:text-white hover:underline" : "hover:text-brand-700 hover:underline")}
          >
            Home
          </Link>
        </li>
        {items.map((item) => (
          <li key={item.label} className="flex items-center gap-2">
            <span aria-hidden>/</span>
            {item.href ? (
              <Link
                href={item.href}
                className={cn(light ? "hover:text-white hover:underline" : "hover:text-brand-700 hover:underline")}
              >
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className={light ? "text-white" : "text-ink"}>
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
