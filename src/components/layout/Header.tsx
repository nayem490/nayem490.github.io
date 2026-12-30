import { Download, Menu, X } from "lucide-react";
import { sectionIds } from "../../data/navigation";
import { site } from "../../data/site";
import { useActiveSection } from "../../hooks/useActiveSection";
import { useDismissableMenu } from "../../hooks/useDismissableMenu";
import { ActionLink } from "../ui/ActionLink";
import { Icon } from "../ui/Icon";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";

export function Header() {
  const active = useActiveSection(sectionIds);
  const { open, setOpen, containerRef, toggleRef } = useDismissableMenu();
  const resume = <ActionLink label="Resume" href={site.links.resume} variant="primary" size="sm" icon={Download} download />;

  return (
    <header ref={containerRef} className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
      <div className="container-page flex min-h-18 items-center justify-between gap-4">
        <a href="#home" className="flex min-h-11 items-center gap-2.5 font-display text-lg font-semibold text-ink">
          <img src="./icons/favicon.svg" alt="" width="32" height="32" />
          {site.name}
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          <NavLinks active={active} />
          {resume}
        </nav>

        <button ref={toggleRef} type="button" className="icon-btn lg:hidden" onClick={() => setOpen(!open)}
          aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"}>
          <Icon source={open ? X : Menu} />
        </button>

        <MobileMenu open={open}>
          <NavLinks active={active} onSelect={() => setOpen(false)} />
          <div className="mt-4 grid">{resume}</div>
        </MobileMenu>
      </div>
    </header>
  );
}
