import type { Achievement } from "./types";

/**
 * Only real, verifiable entries. Items with `todo: true` are placeholders
 * and are NOT rendered on the site until you fill them in and remove the flag.
 */
export const achievements: Achievement[] = [
  {
    id: "ygpa",
    title: { en: "YGPA 8.19" },
    org: "Alipurduar Government Engineering and Management College",
    date: "", // TODO: add date
    description: {
      en: "B.Tech in Artificial Intelligence, current academic standing (expected 2028).",
    },
  },
  {
    id: "iit-raipur-minor",
    title: { en: "Minor in AI: project grade 9.1" },
    org: "IIT Raipur",
    date: "", // TODO: add date
    description: {
      en: "Completed the Minor Degree in Artificial Intelligence with a project grade of 9.1.",
    },
  },
  {
    id: "campusx-llm-eval",
    title: { en: "Completed LLM Evaluation learning programme" },
    org: "CampusX",
    date: "", // TODO: add date
    description: {
      en: "19-video programme on LLM app evaluation, RAG evaluation, retriever/generator assessment and offline/online evaluation. A learning programme, not a certification.",
    },
  },
  {
    id: "iem-research-internship",
    title: { en: "Research internship in secure RAG" },
    org: "Institute of Engineering & Management (IEM), Kolkata",
    date: "2026-08",
    description: {
      en: "Completed a research internship (May–Aug 2026) on secure, domain-adaptive retrieval-augmented generation.",
    },
  },
  {
    id: "todo-1",
    title: { en: "TODO: hackathon / competition / award" },
    org: "TODO",
    date: "TODO",
    description: { en: "TODO: describe the achievement." },
    todo: true,
  },
];

export const visibleAchievements = achievements.filter((a) => !a.todo);
