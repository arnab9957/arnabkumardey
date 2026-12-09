import type { SkillGroup } from "./types";

/**
 * `icon` keys map to components in components/ui/tech-icon.tsx.
 * `level`: using = used in projects/work · exploring = actively trying out · learning = studying now.
 */
export const skillGroups: SkillGroup[] = [
  {
    id: "ai-eng",
    title: {
      en: "AI Engineering & LLM Apps",
      bn: "এআই ইঞ্জিনিয়ারিং ও এলএলএম অ্যাপ",
      hi: "एआई इंजीनियरिंग और एलएलएम ऐप्स",
    },
    icon: "brain",
    skills: [
      { name: "RAG", level: "using", icon: "layers" },
      { name: "LangChain", level: "using", icon: "langchain" },
      { name: "Embeddings", level: "using", icon: "vector" },
      { name: "Vector search", level: "using", icon: "search" },
      { name: "Retrieval workflows", level: "using", icon: "workflow" },
      { name: "Prompt engineering", level: "using", icon: "message" },
      { name: "LLM application development", level: "using", icon: "bot" },
      { name: "Agentic AI fundamentals", level: "learning", icon: "network" },
    ],
  },
  {
    id: "llm-eval",
    title: { en: "LLM Evaluation", bn: "এলএলএম মূল্যায়ন", hi: "एलएलएम मूल्यांकन" },
    icon: "gauge",
    skills: [
      { name: "Factuality", level: "using", icon: "check" },
      { name: "Groundedness", level: "using", icon: "anchor" },
      { name: "Relevance", level: "using", icon: "target" },
      { name: "Tone", level: "using", icon: "message" },
      { name: "Cost awareness", level: "using", icon: "coins" },
      { name: "RAG evaluation", level: "using", icon: "layers" },
      { name: "Offline & online evaluation", level: "using", icon: "gauge" },
      { name: "Regression testing", level: "using", icon: "test" },
      { name: "DeepEval", level: "exploring", icon: "flask" },
      { name: "LangSmith", level: "exploring", icon: "langchain" },
    ],
  },
  {
    id: "ml",
    title: {
      en: "ML / DL / Data Science",
      bn: "এমএল / ডিএল / ডেটা সায়েন্স",
      hi: "एमएल / डीएल / डेटा साइंस",
    },
    icon: "cpu",
    skills: [
      { name: "PyTorch", level: "using", icon: "pytorch" },
      { name: "scikit-learn", level: "using", icon: "sklearn" },
      { name: "NLP", level: "using", icon: "message" },
      { name: "Computer vision", level: "using", icon: "eye" },
      { name: "OpenCV", level: "using", icon: "opencv" },
      { name: "YOLO", level: "using", icon: "yolo" },
      { name: "Explainable AI (XAI)", level: "using", icon: "lightbulb" },
      { name: "Neural networks", level: "using", icon: "network" },
    ],
  },
  {
    id: "lang",
    title: { en: "Programming", bn: "প্রোগ্রামিং", hi: "प्रोग्रामिंग" },
    icon: "code",
    skills: [
      { name: "Python", level: "using", icon: "python" },
      { name: "C", level: "using", icon: "c" },
      { name: "C++", level: "using", icon: "cpp" },
      { name: "JavaScript", level: "using", icon: "javascript" },
      { name: "TypeScript", level: "using", icon: "typescript" },
      { name: "Dart", level: "using", icon: "dart" },
    ],
  },
  {
    id: "backend",
    title: { en: "Backend", bn: "ব্যাকএন্ড", hi: "बैकएंड" },
    icon: "server",
    skills: [
      { name: "FastAPI", level: "using", icon: "fastapi" },
      { name: "Node.js", level: "using", icon: "node" },
      { name: "Express.js", level: "using", icon: "express" },
      { name: "REST APIs", level: "using", icon: "api" },
    ],
  },
  {
    id: "frontend",
    title: { en: "Frontend", bn: "ফ্রন্টএন্ড", hi: "फ्रंटएंड" },
    icon: "layout",
    skills: [
      { name: "React.js", level: "using", icon: "react" },
      { name: "Next.js", level: "using", icon: "next" },
      { name: "Flutter", level: "using", icon: "flutter" },
      { name: "HTML", level: "using", icon: "html" },
      { name: "CSS", level: "using", icon: "css" },
      { name: "Tailwind CSS", level: "using", icon: "tailwind" },
    ],
  },
  {
    id: "data",
    title: {
      en: "Databases & Vector Stores",
      bn: "ডেটাবেস ও ভেক্টর স্টোর",
      hi: "डेटाबेस और वेक्टर स्टोर",
    },
    icon: "database",
    skills: [
      { name: "PostgreSQL", level: "using", icon: "postgres" },
      { name: "MySQL", level: "using", icon: "mysql" },
      { name: "Supabase", level: "using", icon: "supabase" },
      { name: "Firebase", level: "using", icon: "firebase" },
      { name: "Qdrant", level: "using", icon: "qdrant" },
      { name: "ChromaDB", level: "using", icon: "database" },
    ],
  },
  {
    id: "ops",
    title: {
      en: "MLOps, Cloud & DevOps",
      bn: "এমএলঅপস, ক্লাউড ও ডেভঅপস",
      hi: "एमएलऑप्स, क्लाउड और डेवऑप्स",
    },
    icon: "cloud",
    skills: [
      { name: "MLflow", level: "using", icon: "mlflow" },
      { name: "Docker", level: "using", icon: "docker" },
      { name: "GitHub Actions", level: "using", icon: "githubactions" },
      { name: "Pytest", level: "using", icon: "pytest" },
      { name: "CI/CD", level: "using", icon: "workflow" },
      { name: "Kubernetes fundamentals", level: "exploring", icon: "kubernetes" },
      { name: "Google Cloud", level: "using", icon: "gcp" },
      { name: "AWS", level: "learning", icon: "aws" },
      { name: "Azure", level: "learning", icon: "azure" },
    ],
  },
];
