import { Section } from "../components/layout/Section";
import { Card } from "../components/ui/Card";
import { Icon } from "../components/ui/Icon";
import { Reveal, RevealList } from "../components/ui/Reveal";
import { aiCapabilities } from "../data/ai";
import { PipelineDiagram } from "./ai/PipelineDiagram";

export function AiEngineering() {
  return (
    <Section id="ai" title="AI engineering and exploration" className="on-dark"
      intro="What I build and explore with AI, starting with the pipeline behind a grounded answer.">
      <Reveal><PipelineDiagram /></Reveal>
      <RevealList className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {aiCapabilities.map(({ icon, title, description }) => (
          <Card key={title}>
            <Icon source={icon} className="text-signal" />
            <h3 className="card-title mt-5">{title}</h3>
            <p className="mt-2 leading-relaxed">{description}</p>
          </Card>
        ))}
      </RevealList>
    </Section>
  );
}
