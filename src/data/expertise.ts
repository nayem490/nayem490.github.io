import { Blocks, Bot, CodeXml, Database, Layers, Lock, MessageSquare, Plug, Search, Sparkles, SquareTerminal } from "lucide-react";
import type { SkillGroup } from "../types";

export const skillGroups: SkillGroup[] = [
  {
    title: "AI & machine learning",
    skills: [
      { name: "Large language models (LLMs)", icon: MessageSquare },
      { name: "Generative AI", icon: Sparkles },
      { name: "RAG architecture", icon: Layers },
      { name: "AI agents", icon: Bot },
      { name: "Prompt engineering", icon: SquareTerminal },
      { name: "Model integration", icon: Plug },
      { name: "Embeddings and semantic search", icon: Search },
    ],
  },
  {
    title: "Backend engineering",
    skills: [
      { name: "Node.js", icon: "nodedotjs" },
      { name: "Express.js", icon: "express" },
      { name: "REST API development", icon: CodeXml },
      { name: "Authentication and authorization", icon: Lock },
      { name: "API architecture", icon: Blocks },
    ],
  },
  {
    title: "Frontend development",
    skills: [
      { name: "HTML5", icon: "html5" },
      { name: "CSS3", icon: "css" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
      { name: "JavaScript", icon: "javascript" },
      { name: "React.js", icon: "react" },
      { name: "Next.js", icon: "nextdotjs" },
      { name: "TypeScript", icon: "typescript" },
    ],
  },
  {
    title: "Database & infrastructure",
    skills: [
      { name: "MongoDB", icon: "mongodb" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "Prisma", icon: "prisma" },
      { name: "pgvector", icon: Database },
      { name: "Docker", icon: "docker" },
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
    ],
  },
];
