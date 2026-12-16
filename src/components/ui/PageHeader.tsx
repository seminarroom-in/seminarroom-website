import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Crumb = { label: string; href?: string };

type Props = {
  crumbs: Crumb[];
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  actions?: ReactNode;
};

export function PageHeader({ crumbs, eyebrow, title, description, actions }: Props) {
  return (
    <div className="border-b border-border bg-gradient-to-b from-accent-soft/40 via-canvas to-canvas">
      <Breadcrumbs items={crumbs} />
      <div className="container-site pb-12 pt-6 md:pb-16">
        <SectionHeading as="h1" eyebrow={eyebrow} title={title} description={description} />
        {actions ? <div className="mt-8 flex flex-wrap gap-3">{actions}</div> : null}
      </div>
    </div>
  );
}
