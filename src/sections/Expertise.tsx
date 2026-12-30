import { Section } from "../components/layout/Section";
import { Card } from "../components/ui/Card";
import { Icon } from "../components/ui/Icon";
import { RevealList } from "../components/ui/Reveal";
import { skillGroups } from "../data/expertise";

export function Expertise() {
  return (
    <Section id="expertise" title="Technical expertise" className="border-t border-line"
      intro="The tools and concepts I work with, grouped by the layer of the system they belong to.">
      <RevealList className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group) => (
          <Card key={group.title}>
            <h3 className="card-title border-b border-line pb-4">{group.title}</h3>
            <ul className="mt-5 space-y-3.5">
              {group.skills.map((skill) => (
                <li key={skill.name} className="flex items-center gap-3">
                  <Icon source={skill.icon} className="text-primary" />
                  <span className="text-ink">{skill.name}</span>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </RevealList>
    </Section>
  );
}
