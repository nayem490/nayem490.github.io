import { Blocks, CodeXml, Database, Layers, Lock, Plug, Search, Sparkles } from "lucide-react";
import type { Feature } from "../types";

export const principles: Feature[] = [
  {
    icon: Blocks,
    title: "Scalable architecture",
    description: "Separate concerns into modules with clear contracts, so parts can scale and change independently.",
  },
  {
    icon: CodeXml,
    title: "Clean, maintainable code",
    description: "Small functions, honest names and tests around the behaviour that matters.",
  },
  {
    icon: Layers,
    title: "SOLID principles",
    description: "One reason to change per module, and dependencies that point toward abstractions.",
  },
  {
    icon: Sparkles,
    title: "Design patterns",
    description: "MVC, Factory, Strategy and others, used when they remove complexity rather than add it.",
  },
  {
    icon: Plug,
    title: "API design",
    description: "Consistent resources, validated input, predictable errors and versioning.",
  },
  {
    icon: Database,
    title: "Database optimization",
    description: "Model data around access patterns, index deliberately and read the query plan.",
  },
  {
    icon: Lock,
    title: "Performance and security",
    description: "Least privilege, secrets out of code, caching and rate limits where measurements call for them.",
  },
  {
    icon: Search,
    title: "Reliable production systems",
    description: "Logs, metrics, timeouts and safe rollbacks, so failures are visible and recoverable.",
  },
];
