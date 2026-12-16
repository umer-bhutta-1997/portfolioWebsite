import { useEffect, useRef } from "react";

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add("visible"); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

function Reveal({ className = "", ...props }) {
  return <div ref={useReveal()} className={`reveal ${className}`} {...props} />;
}

const experiences = [
  {
    title: "Lead AI Engineer, Government Projects",
    company: "Autosphere.ai with MMx, for the Pakistan Digital Authority (PDA)",
    period: "2025 — Present",
    type: "Client Project",
    current: true,
    responsibilities: [
      "Lead AI architecture and technical direction for government AI systems with strict rules on privacy and reliability.",
      "Designed decision-support systems that let leadership ask questions in plain language and get answers with citations.",
      "Built hybrid search with Elasticsearch and vector embeddings across structured records and documents.",
      "Designed multi-agent workflows that plan, call tools and complete multi-step processes.",
      "Added guardrails and evaluation that keep answers tied to the source data.",
      "Mentor engineers on AI system design, retrieval and production deployment.",
    ],
    tags: ["RAG", "Elasticsearch", "Multi-agent systems", "Guardrails", "OCR", "Evaluation"],
  },
  {
    title: "AI Engineer, Lead AI and Automation",
    company: "Autosphere.ai",
    period: "March 2024 — Present",
    type: "Full-Time",
    current: true,
    responsibilities: [
      "Built fine-tuning pipelines and adapted vision models to read documents in Urdu and Arabic.",
      "Built desktop automation that combines computer vision, OCR and language models to find and use what is on screen.",
      "Developed tools that write, modernize and improve RPA workflows from plain-language instructions.",
      "Designed modular agent workflows with large, small and vision language models for enterprise RPA.",
      "Built SDKs and pipelines for document parsing and structured data generation.",
    ],
    tags: ["Fine-tuning", "Vision models", "Urdu and Arabic OCR", "RPA", "LangChain", "Python"],
  },
  {
    title: "Senior AI Engineer",
    company: "Rawa'a",
    period: "Oct 2024 — Jan 2025",
    type: "Part-Time, Remote",
    current: false,
    responsibilities: [
      "Improved stock forecasting accuracy by 28% with advanced LSTM models and ensembles.",
      "Designed data pipelines that combine price history, news sentiment and technical indicators.",
      "Built internal tools for experiment tracking, feature engineering and model validation.",
    ],
    tags: ["PyTorch", "LSTM", "Time series", "Ensembles", "Sentiment analysis"],
  },
  {
    title: "ML Engineer",
    company: "DiveDeepAI",
    period: "Aug 2022 — Feb 2024",
    type: "Full-Time",
    current: false,
    responsibilities: [
      "Delivered chatbots, document classifiers and vision-based inspection tools for fintech, retail and healthcare clients.",
      "Built machine learning pipelines and real-time inference services with Docker, in the cloud and on client servers.",
      "Fine-tuned transformer models and built them into working applications.",
      "Built dashboards that helped clients see and use model results.",
    ],
    tags: ["TensorFlow", "PyTorch", "Docker", "NLP", "Computer vision", "Tableau"],
  },
];

const education = [
  { degree: "Bachelor of Electrical Engineering (Telecommunications)", school: "NUST, Islamabad", period: "2015 — 2019" },
];

const research = [
  {
    title: "Reducing hallucination in LLMs",
    text: "Research into why models make things up, and how to check answers with less human review.",
  },
  {
    title: "Smaller models through distillation",
    text: "Research into moving knowledge from large language models into smaller, faster ones.",
  },
  {
    title: "Transformer from scratch",
    text: "Built the \"Attention Is All You Need\" model without external libraries and trained it to complete sentences.",
  },
  {
    title: "BERT fine-tuning",
    text: "Fine-tuned BERT to classify the sentiment of IMDB movie reviews.",
  },
];

export default function Experience() {
  return (
    <section id="experience" style={{ background: "#080808", padding: "100px 0" }}>
      <div className="max-w-6xl mx-auto px-5">
        {/* Header */}
        <Reveal className="mb-16">
          <p className="text-xs font-semibold tracking-widest uppercase text-gray-500 mb-3">Experience</p>
          <h2
            className="font-black text-white leading-none"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", letterSpacing: "-0.03em" }}
          >
            Where I&apos;ve<br />
            <span className="text-gray-500">shipped AI.</span>
          </h2>
        </Reveal>

        {/* Timeline */}
        <div className="flex flex-col gap-0">
          {experiences.map((exp, i) => (
            <Reveal key={i} className="flex gap-6 pb-12" style={{ transitionDelay: `${i * 80}ms` }}>
              {/* Timeline line + dot */}
              <div className="flex flex-col items-center">
                <div
                  className="timeline-dot mt-1"
                  style={{ background: exp.current ? "#22c55e" : "#374151" }}
                />
                {i < experiences.length - 1 && (
                  <div
                    className="w-px flex-1 mt-3"
                    style={{ background: "rgba(255,255,255,0.06)" }}
                  />
                )}
              </div>

              {/* Content */}
              <div className="flex-1 pb-2">
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div>
                    <h3 className="text-white font-bold text-lg leading-tight">{exp.title}</h3>
                    <p className="text-gray-400 text-sm mt-0.5">
                      {exp.company}
                      <span className="mx-2">·</span>
                      <span
                        className="px-2 py-0.5 rounded text-xs"
                        style={{ background: "rgba(255,255,255,0.05)", color: "#9ca3af" }}
                      >
                        {exp.type}
                      </span>
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {exp.current && <span className="status-dot green" />}
                    <span className="text-gray-400 text-sm font-mono">{exp.period}</span>
                  </div>
                </div>

                {/* Responsibilities */}
                <ul className="space-y-2 mb-4">
                  {exp.responsibilities.map((r, j) => (
                    <li key={j} className="flex gap-3 text-sm text-gray-300 leading-relaxed">
                      <span className="text-gray-500 flex-shrink-0">—</span>
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {exp.tags.map((t, j) => (
                    <span key={j} className="tag">{t}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <h2 className="text-white font-black text-2xl sm:text-3xl mb-6 tracking-tight">Education</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {education.map((item) => (
            <div key={item.degree} className="card-dark p-6">
              <h3 className="text-white font-bold mb-1">{item.degree}</h3>
              <p className="text-gray-400 text-sm">{item.school}</p>
              <p className="text-gray-400 text-sm font-mono mt-2">{item.period}</p>
            </div>
          ))}
        </div>

        <h2 className="text-white font-black text-2xl sm:text-3xl mt-14 mb-6 tracking-tight">Research and model training</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
          {research.map(({ title, text }) => (
            <li key={title} className="border-t border-white/15 pt-4">
              <h3 className="text-white font-bold mb-1">{title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
