import { useState } from "react";
import { Link } from "react-router-dom";
import NeuralNetworkBackground from "./NeuralNetworkBackground";
import { PROJECT_MAILTO } from "../site";

// Full years since the first role, August 2022.
function yearsOfExperience() {
  const now = new Date();
  const months = (now.getFullYear() - 2022) * 12 + (now.getMonth() - 7);
  return Math.floor(months / 12);
}

export default function Hero() {
  const [experience] = useState(yearsOfExperience);

  const facts = [
    { value: `${experience}+`, label: "years in AI engineering" },
    { value: "50+", label: "AI systems and automations delivered" },
    { value: "15+", label: "language and vision models deployed" },
    { value: "Master's", label: "in Artificial Intelligence, FAST-NUCES" },
  ];

  return (
    <section
      className="relative flex flex-col grain"
      style={{ background: "#080808", overflow: "hidden", minHeight: "calc(100vh - 70px)" }}
    >
      <NeuralNetworkBackground />
      <div
        className="mesh-blob"
        style={{
          width: "55vw",
          height: "55vw",
          maxWidth: 700,
          maxHeight: 700,
          background: "radial-gradient(circle, rgba(80,80,90,0.55) 0%, rgba(30,30,38,0.4) 50%, transparent 75%)",
          top: "-10%",
          right: "-10%",
          animationDuration: "14s",
          zIndex: 2,
        }}
      />

      <div className="relative z-10 flex-1 flex flex-col justify-between max-w-6xl w-full mx-auto px-5 py-14 md:py-20">
        <div>
          <div className="flex items-center gap-2 mb-8">
            <span className="status-dot green" />
            <span className="text-sm text-gray-300">Available for AI projects</span>
          </div>

          <p className="text-lg md:text-xl text-gray-300 font-medium mb-4">
            Muhammad Umer Bhutta, AI Engineer
          </p>
          <h1
            className="font-black text-white tracking-tight max-w-4xl"
            style={{ fontSize: "clamp(2.4rem, 6.5vw, 5.2rem)", letterSpacing: "-0.03em", lineHeight: 1.02 }}
          >
            AI agents, RAG and document automation{" "}
            <span className="text-gradient">built for production.</span>
          </h1>

          <p
            className="mt-6 text-gray-300 leading-relaxed max-w-2xl"
            style={{ fontSize: "clamp(1rem, 2vw, 1.2rem)" }}
          >
            I help teams replace slow manual work with AI they can trust. I build the system, then measure
            how well it works before anyone depends on it.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={PROJECT_MAILTO} className="btn-white">Discuss your project</a>
            <Link to="/case-studies" className="btn-ghost">See case studies</Link>
          </div>
        </div>

        <dl className="mt-14 pt-6 grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-white/10">
          {facts.map(({ value, label }) => (
            <div key={label} className="flex flex-col-reverse justify-end">
              <dt className="text-gray-400 text-sm leading-snug mt-1">{label}</dt>
              <dd className="text-white font-black text-3xl md:text-4xl tracking-tight">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
