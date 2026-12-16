import all from "./case_studies/case_studies.json";

// Work built for employers and clients, and work built on my own time.
export const productionWork = all.filter((item) => item.kind !== "project");
export const projects = all.filter((item) => item.kind === "project");

export const charts = {
  "local-llm-benchmark-story-factory": {
    title: "Seconds per task (lower is better)",
    note: "RTX 4050 Laptop, 6 GB. One run per task, November 2026. Blue is the model I chose.",
    format: (value) => `${Math.round(value)} s`,
    views: [
      { name: "Concepts", key: "concepts" },
      { name: "Characters", key: "characters" },
      { name: "Prose", key: "prose" },
    ],
    rows: [
      { label: "Gemma 4 E4B", concepts: 56.3, characters: 45.9, prose: 13.2, highlight: true },
      { label: "Qwen 3.5 9B", concepts: 283.6, characters: 181.3, prose: 41.9 },
      { label: "Gemma 4 26B (MoE)", concepts: 279.1, characters: 307.7, prose: 311.5 },
      { label: "gpt-oss 20B", concepts: 556.3, characters: 283.5, prose: 364.2 },
      { label: "Gemma 4 12B", concepts: 795.7, characters: 909.5, prose: 562.0 },
    ],
  },
  "kaggle-name-that-llm-fine-tuning": {
    title: "Public score of my own pipeline (higher is better)",
    note: "Balanced accuracy across 18 classes, 24 to 27 November 2026. Random guessing scores about 0.056.",
    format: (value) => value.toFixed(3),
    views: [{ name: "Score", key: "score" }],
    rows: [
      { label: "v1: first fine-tune", score: 0.417 },
      { label: "v5: longer training", score: 0.422 },
      { label: "v6: more data first", score: 0.558 },
      { label: "v7: second kind of evidence", score: 0.613, highlight: true },
    ],
  },
};
