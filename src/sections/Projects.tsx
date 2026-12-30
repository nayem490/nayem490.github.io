import { Section } from "../components/layout/Section";
import { RevealList } from "../components/ui/Reveal";
import { projects } from "../data/projects";
import { ProjectCard } from "./projects/ProjectCard";

export function Projects() {
  return (
    <Section id="projects" title="Featured projects"
      intro="Three projects, each framed by the problem, the stack and the engineering decisions behind it.">
      <RevealList className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => <ProjectCard key={project.name} project={project} />)}
      </RevealList>
    </Section>
  );
}
