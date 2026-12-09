import type { Education, Learning } from "./types";

export const education: Education[] = [
  {
    id: "agemc-btech",
    degree: {
      en: "B.Tech in Artificial Intelligence",
      bn: "বি.টেক, আর্টিফিশিয়াল ইন্টেলিজেন্স",
      hi: "बी.टेक, आर्टिफिशियल इंटेलिजेंस",
    },
    institution: "Alipurduar Government Engineering and Management College",
    shortName: "AGEMC",
    period: "Expected 2028",
    grade: "YGPA 8.19",
  },
  {
    id: "iit-raipur-minor",
    degree: {
      en: "Minor Degree in Artificial Intelligence",
      bn: "আর্টিফিশিয়াল ইন্টেলিজেন্সে মাইনর ডিগ্রি",
      hi: "आर्टिफिशियल इंटेलिजेंस में माइनर डिग्री",
    },
    institution: "IIT Raipur",
    period: "Completed",
    grade: "Project grade 9.1",
  },
];

/** Learning programmes. These are NOT certifications. */
export const learning: Learning[] = [
  {
    id: "campusx-llm-eval",
    title: "LLM Evaluation",
    provider: "CampusX",
    kind: "learning-programme",
    description: {
      en: "Completed a 19-video playlist on LLM app evaluation, RAG evaluation, retriever and generator assessment, and offline/online evaluation.",
    },
    topics: [
      "LLM app evaluation",
      "RAG evaluation",
      "Retriever & generator assessment",
      "Offline / online evaluation",
    ],
  },
];
