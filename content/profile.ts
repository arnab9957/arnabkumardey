import type { Localized } from "./types";

export const profile = {
  name: "Arnab Kumar Dey",
  headline: "AI Engineering · LLM Evaluation · RAG · Software Development",
  location: "Alipurduar, West Bengal, India",
  email: "arnabkumardey9957@gmail.com",
  roles: ["AI Engineer", "LLM Evaluation", "RAG Researcher", "MLOps Builder", "Founder's Office"],
  pitch: {
    en: "I build reliable AI systems: retrieval, evaluation and the pipelines that ship them.",
  } as Localized,
  summary: {
    en: "B.Tech Artificial Intelligence student with research experience in secure Retrieval-Augmented Generation (RAG) and hands-on projects in machine learning, LLM evaluation, MLOps and full-stack software development. Interested in engineering reliable AI applications through retrieval, prompt engineering, systematic evaluation, API development, model deployment and cloud workflows.",
  } as Localized,
  /** Short story for the About section: student → researcher → founder's office. */
  story: [
    {
      en: "I'm studying for a B.Tech in Artificial Intelligence at Alipurduar Government Engineering and Management College (AGEMC), and completed a Minor in AI from IIT Raipur along the way.",
    },
    {
      en: "As a Research Intern at IEM Kolkata, I worked on secure, domain-adaptive RAG: graph-guided retrieval, trust-aware knowledge access and formal constraint verification for compliance-heavy domains.",
    },
    {
      en: "Today I work in a startup's Founder's Office, where engineering meets real business problems: Shopify e-commerce, operations, research and marketing strategy.",
    },
  ] as Localized[],
  now: [
    "Agentic AI",
    "LLM Evaluation",
    "LLMOps",
    "DevOps / MLOps",
    "Operations",
    "E-commerce",
    "Marketing strategy",
  ],
  languages: [
    { name: "Bengali", level: "Native" },
    { name: "English", level: "Fluent" },
    { name: "Hindi", level: "Fluent" },
  ],
  problemSolving: {
    platforms: ["LeetCode", "NeetCode", "GeeksforGeeks"],
    strongTopics: ["Dynamic programming", "Hashing", "Greedy algorithms", "Arrays", "Strings"],
  },
} as const;
