import type { Transition, Variants } from "framer-motion";

/** One timing system for the whole site. */
export const ease: Transition = { duration: 0.45, ease: [0.22, 1, 0.36, 1] };

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: ease },
};

export const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

export const hoverLift = { y: -3, transition: { duration: 0.2 } };
