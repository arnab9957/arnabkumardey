import type { Experience } from "./types";

/** Dates are ISO (YYYY-MM or YYYY-MM-DD) for sorting; `end: null` means "Present". */
export const experience: Experience[] = [
  {
    id: "ayan-some-labs",
    role: {
      en: "Founder's Office Associate (Full-Time Intern)",
      bn: "ফাউন্ডার্স অফিস অ্যাসোসিয়েট (পূর্ণকালীন ইন্টার্ন)",
      hi: "फाउंडर्स ऑफिस एसोसिएट (फुल-टाइम इंटर्न)",
    },
    org: "Ayan Some Labs",
    mode: "Hybrid",
    start: "2026-10-23",
    end: null,
    points: [
      {
        en: "Shopify e-commerce development, storefront improvements and API integrations; work with teammates to resolve development issues and hit project milestones.",
      },
      {
        en: "Founder's office research, documentation, operations and strategic initiatives, with clear progress updates, ownership and confidentiality.",
      },
    ],
    tags: ["Shopify", "E-commerce", "APIs", "Operations", "Strategy"],
  },
  {
    id: "iem-research",
    role: { en: "Research Intern", bn: "রিসার্চ ইন্টার্ন", hi: "रिसर्च इंटर्न" },
    org: "Institute of Engineering & Management (IEM), Kolkata",
    location: "Kolkata, India",
    start: "2026-05",
    end: "2026-08",
    points: [
      {
        en: "Researched secure, domain-adaptive RAG for knowledge-intensive and compliance-oriented applications.",
      },
      {
        en: "Explored graph-guided retrieval, trust-aware knowledge access and formal constraint verification to improve grounding and policy alignment.",
      },
    ],
    tags: ["RAG", "Knowledge Graphs", "Security", "Research"],
  },
  {
    id: "sutra-codesphere",
    role: {
      en: "Technical Instructor & Peer Mentor",
      bn: "টেকনিক্যাল ইনস্ট্রাক্টর ও পিয়ার মেন্টর",
      hi: "टेक्निकल इंस्ट्रक्टर और पीयर मेंटर",
    },
    org: "Sutra Tech Club / CodeSphere, AGEMC",
    location: "Alipurduar, India",
    mode: "Volunteer",
    start: "2026",
    end: null,
    points: [
      { en: "Run programming sessions and hands-on activities for about 20–25 junior students." },
      {
        en: "Mentor on fundamentals, problem-solving, debugging and team projects; help plan workshops.",
      },
    ],
    tags: ["Teaching", "Mentoring", "Workshops"],
  },
];
