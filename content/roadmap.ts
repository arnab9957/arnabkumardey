import type { RoadmapItem } from "./types";

/**
 * "What I'm thinking about / want to build next".
 * These are IDEAS, not finished work. The UI labels them that way.
 * TODO (owner): edit, reorder or replace with your own.
 */
export const roadmap: RoadmapItem[] = [
  {
    id: "agentic-eval-harness",
    title: { en: "Agentic evaluation harness" },
    description: {
      en: "TODO: a test harness that scores multi-step agent runs (tool calls, retrieval, final answer) for groundedness and regressions.",
    },
    tags: ["Agentic AI", "LLM Evaluation"],
  },
  {
    id: "llmops-observability",
    title: { en: "LLMOps observability" },
    description: {
      en: "TODO: tracing, cost and latency dashboards for LLM apps, with online evaluation hooked into production traffic.",
    },
    tags: ["LLMOps", "Observability"],
  },
  {
    id: "rag-eval-ci",
    title: { en: "RAG evaluation in CI" },
    description: {
      en: "TODO: run retriever and generator evals on every pull request so quality regressions fail the build.",
    },
    tags: ["RAG", "CI/CD", "MLOps"],
  },
];
