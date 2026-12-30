import type { ReactNode } from "react";
import { ActionLink } from "../../components/ui/ActionLink";
import { Card } from "../../components/ui/Card";
import type { Project } from "../../types";

const Missing = ({ children }: { children: ReactNode }) => <span className="placeholder-text">{children}</span>;

export function ProjectCard({ project }: { project: Project }) {
  const { name, image, description, problem, technologies, highlights, demoUrl, repoUrl } = project;
  const details: [string, ReactNode][] = [
    ["Problem it solves", problem ?? <Missing>Add the problem</Missing>],
    ["Technologies used", technologies?.join(", ") ?? <Missing>Add the tech stack</Missing>],
    ["Technical highlights", highlights
      ? <ul className="list-disc pl-4">{highlights.map((h) => <li key={h}>{h}</li>)}</ul>
      : <Missing>Add 2–3 highlights</Missing>],
  ];

  return (
    <Card className="flex flex-col overflow-hidden p-0!">
      <img src={`./${image}`} width="640" height="400" loading="lazy" decoding="async"
        alt={image.endsWith(".svg") ? `Placeholder artwork for ${name}; screenshot not added yet` : `Screenshot of ${name}`}
        className="aspect-[16/10] w-full border-b border-line object-cover" />
      <div className="flex flex-1 flex-col p-6">
        <h3 className="card-title">{name}</h3>
        <p className="mt-3">{description ?? <Missing>Add a one-sentence description</Missing>}</p>
        <dl className="mt-6 space-y-4 text-sm">
          {details.map(([term, value]) => (
            <div key={term}>
              <dt className="font-semibold text-ink">{term}</dt>
              <dd className="mt-1.5">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-auto grid grid-cols-2 gap-3 pt-7">
          <ActionLink label="Live demo" size="sm" href={demoUrl} />
          <ActionLink label="GitHub" size="sm" icon="github" href={repoUrl} />
        </div>
      </div>
    </Card>
  );
}
