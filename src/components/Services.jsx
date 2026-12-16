import { Link } from "react-router-dom";

const services = [
  {
    title: "Knowledge assistants (RAG)",
    problem: "Your team can't find answers buried in documents.",
    result: "Ask in plain language and get an answer with its source, limited to what the documents support.",
    tech: "Hybrid search, reranking, Qdrant, Elasticsearch",
    caseStudy: "enterprise-rag-knowledge-search",
  },
  {
    title: "Document automation and OCR",
    problem: "People retype data from scans, PDFs and forms.",
    result: "Structured data with confidence checks, so that only the doubtful fields need a person.",
    tech: "PaddleOCR, vision models, validation rules",
    caseStudy: "document-intelligence-ocr-pipeline",
  },
  {
    title: "AI agents and workflows",
    problem: "A process has too many steps and decisions for simple automation.",
    result: "Agents with clear limits, tool permissions and human approval where it matters.",
    tech: "LangGraph, tool calling, tracing",
    caseStudy: "multi-agent-ai-workflow-systems",
  },
  {
    title: "Desktop and legacy app automation",
    problem: "The software you depend on has no API.",
    result: "Automation that sees the screen, checks each action and stops when it isn't sure.",
    tech: "Computer vision, OCR, RPA",
    caseStudy: "vision-based-desktop-automation",
  },
  {
    title: "AI coding and developer tools",
    problem: "Turning business requirements into scripts takes too long.",
    result: "Reviewable automation code generated from a plain description of the process.",
    tech: "Code generation, SDK-aware validation",
    caseStudy: "ai-agent-rpa-code-generation",
  },
  {
    title: "LLM deployment and evaluation",
    problem: "The demo works, but nobody knows if it is ready for users.",
    result: "Model serving, automated quality tests and monitoring that show when something gets worse.",
    tech: "vLLM, FastAPI, Docker, Prometheus",
    caseStudy: "llm-infrastructure-inference-evaluation",
  },
];

const alsoHelp = [
  {
    title: "Urdu and Arabic documents",
    text: "Reading scans and forms that ordinary OCR gets wrong, including pages that mix scripts.",
    to: "/case-studies/document-intelligence-ocr-pipeline",
  },
  {
    title: "AI on your own servers",
    text: "Open models running inside your network, for data that can't go to an outside provider.",
    to: "/case-studies/local-llm-benchmark-story-factory",
  },
  {
    title: "Customer and sales assistants",
    text: "Chatbots that know your products, answer from real data and hand over to a person.",
    to: "/case-studies/ai-sales-concierge-luxury-watches",
  },
  {
    title: "Public sector AI",
    text: "Decision support with citations, access control and a record of every answer.",
    to: "/case-studies/government-directive-intelligence-rag",
  },
  {
    title: "Forecasting",
    text: "Predictions from time series, tested on periods the model has never seen.",
    to: "/#experience",
  },
  {
    title: "Architecture and team guidance",
    text: "A review of your AI design, or ongoing technical direction for your engineers.",
    to: "/contact#call",
  },
];

const steps = [
  { title: "Understand", text: "We agree on the problem, the data, and how a good result will be measured." },
  { title: "Prove", text: "I build a narrow working version and test it on your real examples." },
  { title: "Ship", text: "We add validation, monitoring and fallbacks, then release gradually." },
  { title: "Improve", text: "Failures become test cases, so quality goes up with use." },
];

export default function Services() {
  return (
    <section id="services" style={{ background: "#080808", padding: "90px 0" }}>
      <div className="max-w-6xl mx-auto px-5">
        <p className="text-xs font-semibold tracking-widest uppercase text-gray-400 mb-3">Services</p>
        <h2
          className="font-black text-white leading-none mb-12"
          style={{ fontSize: "clamp(2rem, 5vw, 4rem)", letterSpacing: "-0.03em" }}
        >
          Problems I<br />
          <span className="text-gray-500">can solve for you.</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-20">
          {services.map((s) => (
            <Link key={s.title} to={`/case-studies/${s.caseStudy}`} className="card-dark p-6 flex flex-col group">
              <h3 className="text-white font-bold text-lg mb-3">{s.title}</h3>
              <p className="text-gray-300 text-sm leading-relaxed mb-2">{s.problem}</p>
              <p className="text-gray-400 text-sm leading-relaxed mb-5">{s.result}</p>
              <p className="text-xs font-mono text-gray-400 mt-auto mb-4">{s.tech}</p>
              <span className="text-sm font-semibold text-white group-hover:underline underline-offset-4">
                See the case study →
              </span>
            </Link>
          ))}
        </div>

        <h2 className="text-white font-black text-2xl sm:text-3xl mb-8 tracking-tight">I can also help with</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6 mb-20">
          {alsoHelp.map(({ title, text, to }) => (
            <li key={title} className="border-t border-white/15 pt-4">
              <Link to={to} className="text-white font-bold underline underline-offset-4 decoration-white/30 hover:decoration-white">
                {title}
              </Link>
              <p className="text-gray-400 text-sm leading-relaxed mt-1">{text}</p>
            </li>
          ))}
        </ul>

        <h2 className="text-white font-black text-2xl sm:text-3xl mb-8 tracking-tight">How a project runs</h2>
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {steps.map((step, i) => (
            <li key={step.title} className="border-t border-white/15 pt-4">
              <p className="font-mono text-sm mb-2" style={{ color: "#4ade80" }}>{i + 1}</p>
              <h3 className="text-white font-bold mb-1">{step.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{step.text}</p>
            </li>
          ))}
        </ol>
        <Link to="/contact" className="btn-white">Discuss your project</Link>
      </div>
    </section>
  );
}
