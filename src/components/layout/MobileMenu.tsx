import { AnimatePresence, m } from "framer-motion";
import type { ReactNode } from "react";

export function MobileMenu({ open, children }: { open: boolean; children: ReactNode }) {
  return (
    <AnimatePresence>
      {open && (
        <m.nav
          id="mobile-menu"
          aria-label="Primary"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-b border-line bg-paper p-5 shadow-lift lg:hidden"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
        >
          {children}
        </m.nav>
      )}
    </AnimatePresence>
  );
}
