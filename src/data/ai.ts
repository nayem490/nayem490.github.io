import { Bot, Layers, MessageSquare, Plug, Search, Sparkles } from "lucide-react";
import type { Feature } from "../types";

export const pipelines = [
  {
    title: "Indexing, when content changes",
    steps: [
      { title: "Load", description: "Parse documents and keep their metadata." },
      { title: "Chunk", description: "Split along headings and meaning." },
      { title: "Embed", description: "Encode each chunk as a vector." },
      { title: "Store", description: "Save vectors and text in PostgreSQL with pgvector." },
    ],
  },
  {
    title: "Answering, on every request",
    steps: [
      { title: "Retrieve", description: "Search by similarity, filtered by user permissions." },
      { title: "Assemble", description: "Fit the best passages into a token budget." },
      { title: "Generate", description: "Call a hosted or local model and stream the reply." },
      { title: "Check", description: "Validate the format and attach sources." },
    ],
  },
];

export const aiCapabilities: Feature[] = [
  {
    icon: MessageSquare,
    title: "LLM-powered applications",
    description: "Features where a model is one component, with typed inputs, validated outputs, retries and a fallback.",
  },
  {
    icon: Search,
    title: "Vector search and embeddings",
    description: "Finding content by meaning, then combining it with keyword and metadata filters for precision.",
  },
  {
    icon: Bot,
    title: "AI agents and automation",
    description: "Multi-step workflows with a limited set of tools, step limits and human approval for risky actions.",
  },
  {
    icon: Plug,
    title: "Model Context Protocol (MCP)",
    description: "Exposing tools and data to AI clients through one standard interface instead of one-off glue code.",
  },
  {
    icon: Layers,
    title: "Local AI inference",
    description: "Running open-weight models on your own hardware when privacy or cost matters, and weighing quality against memory and speed.",
  },
  {
    icon: Sparkles,
    title: "Multimodal AI integration",
    description: "Accepting images, audio and documents as input, and turning them into structured data an app can use.",
  },
];
