import { m } from "framer-motion";
import { Section } from "../components/layout/Section";
import { Icon } from "../components/ui/Icon";
import { RevealList } from "../components/ui/Reveal";
import { principles } from "../data/principles";
import { fadeUp } from "../lib/motion";

export function Approach() {
  return (
    <Section id="approach" title="Engineering approach" className="border-t border-line bg-surface"
      intro="The principles I apply so software stays understandable as it grows.">
      <RevealList className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {principles.map(({ icon, title, description }) => (
          <m.li key={title} variants={fadeUp} className="border-t-2 border-ink pt-5">
            <Icon source={icon} className="text-primary" />
            <h3 className="mt-4 text-lg font-semibold">{title}</h3>
            <p className="mt-2 leading-relaxed">{description}</p>
          </m.li>
        ))}
      </RevealList>
    </Section>
  );
}
