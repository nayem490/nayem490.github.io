import { brandPaths } from "../../data/brandPaths";
import type { IconSource } from "../../types";
import { cn } from "../../lib/cn";

/** One sizing and colour rule for Lucide icons and technology logos. */
export function Icon({ source, className }: { source: IconSource; className?: string }) {
  const classes = cn("icon", className);
  if (typeof source !== "string") {
    const Lucide = source;
    return <Lucide className={classes} strokeWidth={1.7} aria-hidden="true" />;
  }
  return (
    <svg className={classes} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={brandPaths[source]} />
    </svg>
  );
}
