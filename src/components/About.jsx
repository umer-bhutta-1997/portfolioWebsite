import { useEffect, useRef } from "react";
import { PROJECT_MAILTO } from "../site";

function useReveal(delay = 0) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => el.classList.add("visible"), delay);
          obs.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return ref;
}

const stats = [
  { num: "4+",       label: "Years Building Production AI" },
  { num: "50+",      label: "AI Systems & Automations Delivered" },
  { num: "15+",      label: "LLM / Vision Models Deployed" },
  { num: "Millions", label: "Requests Processed by Systems" },
];

const techStack = [
  { label: "Python",      color: "#3776ab" },
  { label: "LangChain",   color: "#4ade80" },
  { label: "LangGraph",   color: "#4ade80" },
  { label: "OpenAI API",  color: "#74aa9c" },
  { label: "Claude API",  color: "#d4a96a" },
  { label: "Gemini",      color: "#4285f4" },
  { label: "Hugging Face",color: "#ff9d00" },
  { label: "FastAPI",     color: "#009688" },
  { label: "Qdrant",      color: "#dc4e41" },
  { label: "Weaviate",    color: "#00c853" },
  { label: "vLLM",        color: "#a78bfa" },
  { label: "Docker",      color: "#2496ed" },
  { label: "PostgreSQL",  color: "#336791" },
  { label: "Redis",       color: "#dc382d" },
  { label: "AWS",         color: "#ff9900" },
  { label: "GCP",         color: "#4285f4" },
  { label: "PyTorch",     color: "#ee4c2c" },
];

export default function About() {
  const headerRef = useReveal(0);
  const photoRef  = useReveal(0);
  const bioRef    = useReveal(100);
  const statsRef  = useReveal(0);
  const stackRef  = useReveal(0);

  return (
    <section id="about" style={{ background: "#080808", padding: "110px 0 80px" }}>
      <div className="max-w-6xl mx-auto px-5">

        {/* ── Section header ── */}
        <div ref={headerRef} className="reveal mb-16">
          <p className="text-xs font-semibold tracking-widest uppercase text-gray-500 mb-3">About</p>
          <h2
            className="font-black text-white leading-none"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", letterSpacing: "-0.03em" }}
          >
            AI engineer.<br />
            <span className="text-gray-600">Production-first. Always.</span>
          </h2>
        </div>

        {/* ── Top grid: Photo + Bio ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start mb-12">

          {/* Photo card */}
          <div ref={photoRef} className="reveal">
            <div className="card-dark p-1" style={{ borderRadius: 18 }}>
              <div className="relative overflow-hidden" style={{ borderRadius: 14, height: 360 }}>
                <img
                  src="/picture.jpg"
                  alt="Muhammad Umer Bhutta"
                  className="w-full h-full object-cover object-top"
                  style={{ filter: "grayscale(15%)" }}
                />
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(to top, rgba(8,8,8,0.85) 0%, transparent 50%)" }}
                />
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="text-white font-bold text-lg leading-tight">Muhammad Umer Bhutta</p>
                  <p className="text-gray-400 text-sm mt-0.5">AI Engineer · Islamabad, Pakistan</p>
                  <div className="flex items-center gap-2 mt-3">
                    <span className="status-dot green" />
                    <span className="text-xs text-gray-400">Available for AI projects</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Trust badge */}
            <div
              className="mt-5 flex items-start gap-3 px-4 py-3 rounded-xl"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
            >
              <svg className="flex-shrink-0 mt-0.5" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
              <p className="text-xs text-gray-400 leading-relaxed">
                Delivered AI systems used by{" "}
                <span className="text-gray-300 font-medium">startups, enterprises, and government-scale platforms</span>{" "}
                — shipped and running in production.
              </p>
            </div>
          </div>

          {/* Bio + CTA */}
          <div ref={bioRef} className="reveal flex flex-col gap-6">

            {/* Role pill */}
            <div
              className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide"
              style={{ background: "rgba(74,222,128,0.08)", border: "1px solid rgba(74,222,128,0.2)", color: "#4ade80" }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              AI Engineer | Building Production-Grade AI Systems
            </div>

            {/* Headline bio */}
            <div>
              <p className="text-white font-semibold text-xl leading-snug mb-4">
                I design and build production AI systems across LLMs, RAG pipelines, computer vision, and intelligent automation.
              </p>
              <p className="text-gray-400 leading-relaxed text-[15px]">
                Over the past <span className="text-white font-semibold">4+ years</span> I have delivered{" "}
                <span className="text-white font-semibold">50+ AI solutions</span> for startups, enterprises, and internal
                platforms — ranging from LLM-powered knowledge systems and AI agents to computer vision automation and
                large-scale data pipelines.
              </p>
              <p className="text-gray-400 leading-relaxed text-[15px] mt-3">
                My expertise spans the entire AI lifecycle:{" "}
                <span className="text-gray-300">data ingestion, model training & fine-tuning, RAG architecture,
                inference optimization, and scalable deployment.</span>
              </p>
              <p className="text-gray-400 leading-relaxed text-[15px] mt-3">
                I specialize in building AI that is{" "}
                <span className="text-white font-semibold">fast, reliable, and production-ready</span> — not just demos.
                Whether it's RAG systems, autonomous AI agents, OCR pipelines, enterprise knowledge assistants, or
                large-scale AI infrastructure, I can take an idea from{" "}
                <span className="text-gray-300 font-medium">concept → prototype → production.</span>
              </p>
            </div>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-3">
              <a href={PROJECT_MAILTO} className="btn-white inline-flex items-center gap-2">
                Discuss your project
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                </svg>
              </a>
              <a href="#case-studies" className="btn-ghost inline-flex items-center gap-2">
                View My Work
              </a>
            </div>
          </div>
        </div>

        {/* ── Stats ── */}
        <div ref={statsRef} className="reveal grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {stats.map((s, i) => (
            <div
              key={i}
              className="card-dark p-6 flex flex-col items-center text-center"
              style={{ borderRadius: 14 }}
            >
              <p
                className="font-black text-white leading-none mb-1"
                style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.04em" }}
              >
                {s.num}
              </p>
              <p className="text-gray-500 text-xs font-medium leading-snug mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        {/* ── Tech Stack Strip ── */}
        <div ref={stackRef} className="reveal mb-12">
          <div
            className="card-dark px-6 py-5"
            style={{ borderRadius: 14 }}
          >
            <p className="text-xs font-semibold tracking-widest uppercase text-gray-600 mb-4">
              Tech & Tools
            </p>
            <div className="flex flex-wrap gap-2">
              {techStack.map((t, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium"
                  style={{
                    background: `${t.color}10`,
                    border: `1px solid ${t.color}30`,
                    color: t.color,
                  }}
                >
                  {t.label}
                </span>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
