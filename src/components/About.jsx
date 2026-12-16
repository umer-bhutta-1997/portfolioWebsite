import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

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

const principles = [
  { title: "Numbers before opinions", text: "We agree on a test first, so we both know when the system is good enough." },
  {
    title: "The smallest model that does the job",
    text: "When I tested five open models on my laptop, the smallest one did the everyday work and was by far the fastest.",
  },
  { title: "People keep the final say", text: "Anything costly or public waits for a person to approve it." },
];

export default function About() {
  const headerRef = useReveal(0);
  const photoRef  = useReveal(0);
  const bioRef    = useReveal(100);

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
            <span className="text-gray-500">I measure what I build.</span>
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
                  <p className="text-gray-400 text-sm mt-0.5">Lead AI Engineer · Islamabad, Pakistan</p>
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

            <div className="text-gray-300 leading-relaxed">
              <p className="text-white font-semibold text-xl leading-snug mb-4">
                I&apos;m Umer. I build AI systems for work that has to be right.
              </p>
              <p className="mb-3">
                I&apos;ve delivered more than 50 AI systems and automations, from document processing and
                knowledge search to agents that work inside real business software. I lead AI and automation
                at Autosphere.ai, including AI systems for the Pakistan Digital Authority.
              </p>
              <p>
                On my own time I train models for Kaggle, test open models on a laptop GPU, and build tools
                for checking AI agents. I write about what I learn, including what fails.
              </p>
            </div>

            <ul className="flex flex-col gap-4 border-t border-white/10 pt-6">
              {principles.map(({ title, text }) => (
                <li key={title}>
                  <p className="text-white font-semibold">{title}</p>
                  <p className="text-gray-400 text-sm leading-relaxed">{text}</p>
                </li>
              ))}
            </ul>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-3">
              <Link to="/contact" className="btn-white inline-flex items-center gap-2">
                Discuss your project
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                </svg>
              </Link>
              <a href="#case-studies" className="btn-ghost inline-flex items-center gap-2">
                View My Work
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
