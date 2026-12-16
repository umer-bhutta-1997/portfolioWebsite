import { Link } from "react-router-dom";

const skills = [
  {
    title: "Evaluation",
    text: "Test sets, model judges and guardrails that show whether an answer can be trusted.",
    tools: "LLM-as-judge, RAGAS, regression tests, tracing, human review",
    proof: { label: "Agent evaluation platform", slug: "ai-agent-evaluation-observability-platform" },
  },
  {
    title: "Model training",
    text: "Fine-tuning open models, and checking that the gain is real.",
    tools: "PyTorch, LoRA, 4-bit training, multi-GPU, Hugging Face",
    proof: { label: "Fine-tuning Qwen3 for Kaggle", slug: "kaggle-name-that-llm-fine-tuning" },
  },
  {
    title: "Agent harnesses",
    text: "The code around the model: tools, limits, handoffs, review loops and recovery.",
    tools: "LangGraph, CrewAI, Claude Agent SDK, tool calling, MCP",
    proof: { label: "Multi-agent harness lab", slug: "multi-agent-harness-lab" },
  },
  {
    title: "Local model infrastructure",
    text: "Running open models on your own hardware, within the memory you have.",
    tools: "Ollama, vLLM, quantization, GPU scheduling, ComfyUI",
    proof: { label: "Five models tested on 6 GB", slug: "local-llm-benchmark-story-factory" },
  },
  {
    title: "Retrieval and RAG",
    text: "Search over your documents, with answers that cite their sources.",
    tools: "Hybrid search, reranking, Qdrant, Weaviate, Elasticsearch",
    proof: { label: "Enterprise knowledge search", slug: "enterprise-rag-knowledge-search" },
  },
  {
    title: "Documents and vision",
    text: "Turning scans and screens into data, in English, Urdu and Arabic.",
    tools: "PaddleOCR, OpenCV, vision models, Playwright, RPA",
    proof: { label: "Document intelligence pipeline", slug: "document-intelligence-ocr-pipeline" },
  },
];

const alsoUsed =
  "Python, FastAPI, Flask, Django, LangChain, n8n, OpenAI API, Claude API, Gemini, scikit-learn, spaCy, pandas, Docker, Kubernetes, Linux, PostgreSQL, MySQL, Redis, Prometheus, AWS, GCP";

export default function Skills() {
  return (
    <section id="skills" style={{ background: "#080808", padding: "90px 0" }}>
      <div className="max-w-6xl mx-auto px-5">
        <p className="text-xs font-semibold tracking-widest uppercase text-gray-400 mb-3">Skills</p>
        <h2
          className="font-black text-white leading-none mb-12"
          style={{ fontSize: "clamp(2rem, 5vw, 4rem)", letterSpacing: "-0.03em" }}
        >
          What I do,<br />
          <span className="text-gray-500">and where I did it.</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {skills.map(({ title, text, tools, proof }) => (
            <div key={title} className="border-t border-white/15 pt-5">
              <h3 className="text-white font-bold text-lg mb-2">{title}</h3>
              <p className="text-gray-300 text-sm leading-relaxed mb-2">{text}</p>
              <p className="text-gray-400 text-sm leading-relaxed mb-3">{tools}</p>
              <Link
                to={`/case-studies/${proof.slug}`}
                className="text-sm font-semibold text-white underline underline-offset-4 decoration-white/30 hover:decoration-white"
              >
                {proof.label}
              </Link>
            </div>
          ))}
        </div>

        <p className="text-gray-400 text-sm leading-relaxed mt-12">
          <span className="text-white font-semibold">I also work with: </span>
          {alsoUsed}
        </p>
      </div>
    </section>
  );
}
