import { m, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { fadeUp, stagger } from "../../lib/motion";

interface Props { children: ReactNode; className?: string }

function useInViewProps() {
  const reduced = useReducedMotion();
  return {
    initial: reduced ? (false as const) : "hidden",
    whileInView: "visible",
    viewport: { once: true, margin: "0px 0px -8% 0px" },
  };
}

/** Fades a block in the first time it scrolls into view. */
export function Reveal({ children, className }: Props) {
  return <m.div className={className} variants={fadeUp} {...useInViewProps()}>{children}</m.div>;
}

/** A list whose items (using `fadeUp`) appear one after another. */
export function RevealList({ children, className }: Props) {
  return <m.ul className={className} variants={stagger} {...useInViewProps()}>{children}</m.ul>;
}
