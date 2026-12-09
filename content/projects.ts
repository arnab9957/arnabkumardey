import type { Project, ProjectCategory } from "./types";

export const projectFilters: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "ai-llm", label: "AI & LLM" },
  { id: "mlops", label: "MLOps" },
  { id: "cv", label: "CV" },
  { id: "fullstack", label: "Full-stack" },
  { id: "mobile", label: "Mobile" },
];

export const projects: Project[] = [
  {
    slug: "irsargo",
    title: "IRSARGO",
    subtitle: { en: "Secure Multi-Agent RAG Framework" },
    summary: {
      en: "Knowledge retrieval for aerospace and government compliance, exploring graph-guided retrieval, zero-trust access and formal constraint verification.",
    },
    details: [
      {
        en: "IRSARGO is a research framework for knowledge-intensive, compliance-oriented retrieval in domains such as aerospace and government, where answers must be grounded in the right sources and respect access policy.",
      },
      {
        en: "The work explores three ideas together: graph-guided retrieval to follow relationships between documents and entities, zero-trust access so each agent only sees what it is allowed to, and formal constraint verification to check responses against policy before they are returned.",
      },
    ],
    highlights: [
      { en: "Graph-guided retrieval over domain knowledge" },
      { en: "Zero-trust, trust-aware knowledge access" },
      { en: "Formal constraint verification for grounding and policy alignment" },
    ],
    categories: ["ai-llm"],
    tags: ["RAG", "Multi-Agent", "Security", "Knowledge Graphs"],
    status: "research",
    todo: "TODO: add repository / paper links when they can be shared",
    featured: true,
  },
  {
    slug: "modelops",
    title: "ModelOps",
    subtitle: { en: "Iris ML Training-to-Deployment Pipeline" },
    summary: {
      en: "scikit-learn classifier with MLflow tracking, FastAPI inference, Docker packaging, GitHub Actions CI, Pytest API tests and Kubernetes manifests.",
    },
    details: [
      {
        en: "ModelOps takes a small, well-understood problem (Iris classification) and wraps it in the full lifecycle a production model needs: tracked training, a served API, a container, automated tests and deployment manifests.",
      },
      {
        en: "Experiments are tracked in MLflow, the model is served through a FastAPI inference endpoint, packaged with Docker, tested with Pytest in GitHub Actions CI, and described with Kubernetes manifests for deployment.",
      },
    ],
    highlights: [
      { en: "MLflow experiment tracking" },
      { en: "FastAPI inference service, Dockerized" },
      { en: "GitHub Actions CI with 4 passing Pytest API tests" },
      { en: "Kubernetes manifests" },
    ],
    categories: ["mlops"],
    tags: ["MLOps", "MLflow", "FastAPI", "Docker", "CI/CD", "K8s"],
    status: "completed",
    repo: "https://github.com/arnab9957/modelops",
    featured: true,
  },
  {
    slug: "real-time-work-detection",
    title: "Real-Time Work Detection",
    subtitle: { en: "Offline-first Computer Vision Assistant" },
    summary: {
      en: "Offline-first CV assistant for monitoring procedural experiments with YOLO/Ultralytics; synthetic-data generation and fine-tuning.",
    },
    details: [
      {
        en: "An offline-first vision assistant that watches procedural experiments and recognises the steps being performed, designed to run without a network connection.",
      },
      {
        en: "Built on YOLO (Ultralytics), with synthetic-data generation and fine-tuning to cover the specific objects and actions involved.",
      },
    ],
    highlights: [
      { en: "YOLO / Ultralytics detection" },
      { en: "Synthetic-data generation" },
      { en: "Fine-tuning for the target procedure" },
    ],
    categories: ["cv", "ai-llm"],
    tags: ["YOLO", "CV", "Edge AI"],
    status: "in-progress",
    todo: "TODO: add repository link",
  },
  {
    slug: "passonride",
    title: "PassonRide",
    subtitle: { en: "Peer-to-Peer Vehicle Rental Platform" },
    summary: {
      en: "Flutter app for small-town users with a Supabase backend and a vehicle discovery and booking flow.",
    },
    details: [
      {
        en: "PassonRide is a peer-to-peer vehicle rental platform built for small-town users, where formal rental services are rare.",
      },
      {
        en: "The Flutter app covers vehicle discovery and an end-to-end booking flow, backed by Supabase for data.",
      },
    ],
    highlights: [
      { en: "Flutter client" },
      { en: "Supabase backend" },
      { en: "Vehicle discovery and booking flow" },
    ],
    categories: ["mobile", "fullstack"],
    tags: ["Flutter", "Supabase", "Dart"],
    status: "live",
    live: "https://passon-ride-rental-888.web.app",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
