export const traceSteps = [
  { title: "Question", description: "The user asks something in plain language.", code: "query: \"How do refunds work?\"" },
  { title: "Embed", description: "The question becomes a vector.", code: "embed(query)" },
  { title: "Retrieve", description: "pgvector returns the closest passages.", code: "ORDER BY embedding <=> $1 LIMIT 5" },
  { title: "Generate", description: "The model answers from those passages only.", code: "llm(prompt, context)" },
  { title: "Respond", description: "The answer ships with its sources.", code: "{ answer, sources }" },
];
