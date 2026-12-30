import { Section } from "../components/layout/Section";
import { Reveal } from "../components/ui/Reveal";
import { aboutIntro, aboutTopics } from "../data/about";

export function About() {
  return (
    <Section id="about" title="About me"
      intro="A developer who treats AI features as software: designed, tested and maintained like the rest of the system.">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <Reveal className="space-y-5 text-lg leading-relaxed lg:col-span-5">
          {aboutIntro.map((text) => <p key={text}>{text}</p>)}
        </Reveal>
        <Reveal className="lg:col-span-7">
          {aboutTopics.map(({ title, description }) => (
            <div key={title} className="grid gap-2 border-t border-line py-6 sm:grid-cols-5 sm:gap-6">
              <h3 className="text-lg font-semibold sm:col-span-2">{title}</h3>
              <p className="leading-relaxed sm:col-span-3">{description}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}
