import { Link } from "react-router-dom";
import { charts, projects } from "../caseStudies";
import BarChart from "./BarChart";

export default function Projects() {
  return (
    <section id="projects" style={{ background: "#080808", padding: "90px 0" }}>
      <div className="max-w-6xl mx-auto px-5">
        <p className="text-xs font-semibold tracking-widest uppercase text-gray-400 mb-3">My own projects</p>
        <h2
          className="font-black text-white leading-none mb-5"
          style={{ fontSize: "clamp(2rem, 5vw, 4rem)", letterSpacing: "-0.03em" }}
        >
          Built, tested<br />
          <span className="text-gray-500">and measured.</span>
        </h2>
        <p className="text-gray-300 leading-relaxed max-w-2xl mb-12">
          What I build on my own time: local models, model training, evaluation tools and agent harnesses.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {projects.map(({ slug, title, sector, summary, figures }) => {
            const chart = charts[slug];
            return (
              <article key={slug} className="card-dark p-6 flex flex-col">
                <p className="text-xs font-semibold text-gray-400 mb-2">{sector}</p>
                <h3 className="text-white font-bold text-xl leading-snug mb-3">{title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-6">{summary}</p>
                {chart && <BarChart {...chart} />}
                {figures && (
                  <dl className="grid grid-cols-3 gap-4 border-t border-white/10 pt-5">
                    {figures.map(({ value, label }) => (
                      <div key={label} className="flex flex-col-reverse justify-end">
                        <dt className="text-gray-400 text-xs leading-snug mt-1">{label}</dt>
                        <dd className="text-white font-black text-2xl sm:text-3xl tracking-tight">{value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                <p className="mt-auto pt-6">
                  <Link
                    to={`/case-studies/${slug}`}
                    aria-label={`Read how it works: ${title}`}
                    className="text-sm font-semibold text-white hover:underline underline-offset-4"
                  >
                    Read how it works →
                  </Link>
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
