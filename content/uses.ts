/**
 * /uses page. Tools below come from the CV; add editor, hardware and anything else you like.
 * TODO (owner): fill in the TODO groups.
 */
export const uses: { group: string; items: { name: string; note?: string }[] }[] = [
  {
    group: "AI & ML",
    items: [
      { name: "PyTorch" },
      { name: "scikit-learn" },
      { name: "LangChain" },
      { name: "Jupyter" },
      { name: "MLflow" },
    ],
  },
  {
    group: "Evaluation",
    items: [
      { name: "DeepEval", note: "exploring" },
      { name: "LangSmith", note: "exploring" },
    ],
  },
  {
    group: "Build & ship",
    items: [
      { name: "Git & GitHub" },
      { name: "GitHub Actions" },
      { name: "Docker" },
      { name: "Vercel" },
      { name: "Render" },
      { name: "Google Cloud" },
    ],
  },
  { group: "Editor & terminal", items: [{ name: "TODO" }] },
  { group: "Hardware", items: [{ name: "TODO" }] },
];
