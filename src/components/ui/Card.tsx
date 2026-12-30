import { m, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "../../lib/cn";
import { fadeUp, hoverLift } from "../../lib/motion";

/** Hoverable card, used as an item inside a RevealList. */
export function Card({ children, className }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  return (
    <m.li className={cn("card card-hover", className)} variants={fadeUp} whileHover={reduced ? undefined : hoverLift}>
      {children}
    </m.li>
  );
}
