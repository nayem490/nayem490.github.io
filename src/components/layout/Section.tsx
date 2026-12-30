import type { ReactNode } from "react";
import { cn } from "../../lib/cn";
import { SectionHeading } from "../ui/SectionHeading";

interface Props { id: string; title: string; intro: string; className?: string; children: ReactNode }

/** Shared frame: spacing, width and heading for every content section. */
export function Section({ id, title, intro, className, children }: Props) {
  const headingId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={headingId} className={cn("section", className)}>
      <div className="container-page">
        <SectionHeading id={headingId} title={title} intro={intro} />
        {children}
      </div>
    </section>
  );
}
