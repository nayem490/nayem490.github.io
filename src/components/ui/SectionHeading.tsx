import { Reveal } from "./Reveal";

export function SectionHeading({ id, title, intro }: { id: string; title: string; intro: string }) {
  return (
    <Reveal className="section-head">
      <h2 id={id} className="section-title">{title}</h2>
      <p className="section-intro">{intro}</p>
    </Reveal>
  );
}
