import type { Localized } from "./types";

export type Service = {
  id: string;
  icon: string;
  title: Localized;
  description: Localized;
  tags: string[];
};

export const services: Service[] = [
  {
    id: "rag-llm",
    icon: "brain",
    title: { en: "RAG & LLM app prototypes" },
    description: {
      en: "Retrieval pipelines, embeddings and vector search, prompt design and a working app around them.",
    },
    tags: ["RAG", "LangChain", "Qdrant", "ChromaDB"],
  },
  {
    id: "llm-eval",
    icon: "gauge",
    title: { en: "LLM evaluation setup" },
    description: {
      en: "Metrics for factuality, groundedness and relevance, offline test sets and regression checks for your LLM features.",
    },
    tags: ["DeepEval", "LangSmith", "RAG evaluation"],
  },
  {
    id: "mlops",
    icon: "docker",
    title: { en: "MLOps pipelines & Dockerization" },
    description: {
      en: "Experiment tracking, a served model API, containers, CI with tests and deployment manifests.",
    },
    tags: ["MLflow", "FastAPI", "Docker", "GitHub Actions"],
  },
  {
    id: "fullstack",
    icon: "layout",
    title: { en: "Full-stack web & Flutter apps" },
    description: {
      en: "Web apps with React/Next.js and mobile apps with Flutter, backed by Supabase, Firebase or a REST API.",
    },
    tags: ["Next.js", "Flutter", "Supabase"],
  },
  {
    id: "shopify",
    icon: "workflow",
    title: { en: "Shopify storefront work" },
    description: { en: "Storefront improvements and API integrations for Shopify stores." },
    tags: ["Shopify", "E-commerce", "APIs"],
  },
];

export const processSteps: { id: string; title: Localized; description: Localized }[] = [
  {
    id: "discover",
    title: { en: "Discover" },
    description: {
      en: "We agree on the problem, the users, the constraints and what “done” looks like.",
    },
  },
  {
    id: "build",
    title: { en: "Build" },
    description: { en: "Small, reviewable increments with regular progress updates." },
  },
  {
    id: "evaluate",
    title: { en: "Evaluate" },
    description: {
      en: "Tests and, for AI features, evaluation against real examples before anything ships.",
    },
  },
  {
    id: "ship",
    title: { en: "Ship" },
    description: { en: "Deployment, handover documentation and a walkthrough of the code." },
  },
];

/** TODO (owner): review these answers so they match how you actually work. */
export const faqs: { q: Localized; a: Localized }[] = [
  {
    q: { en: "What do you need from me to get started?" },
    a: {
      en: "A short description of the problem, who will use the result, any deadlines, and access to relevant data or code. The form below is a good starting point.",
    },
  },
  {
    q: { en: "Can you work with an existing codebase?" },
    a: { en: "Yes. I can start by reading the code and suggesting a plan before making changes." },
  },
  {
    q: { en: "How do we communicate?" },
    a: {
      en: "Email by default; we can agree on a chat tool and a regular check-in schedule at the start.",
    },
  },
  {
    q: { en: "How is pricing decided?" },
    a: { en: "It depends on scope. After the first conversation I'll send a written estimate." },
  },
];

/** Hidden unless siteConfig.features.freelancePricing is true. TODO: fill in real prices. */
export const pricing: {
  id: string;
  name: string;
  price: string;
  description: Localized;
  includes: string[];
}[] = [
  {
    id: "todo-starter",
    name: "TODO",
    price: "TODO",
    description: { en: "TODO" },
    includes: ["TODO"],
  },
];
