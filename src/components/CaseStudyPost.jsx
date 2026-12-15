import { useParams, Link } from "react-router-dom";
import { findMeta } from "../content";
import useContent from "../useContent";
import { blogs } from "../blogs";
import { charts } from "../caseStudies";
import BarChart from "./BarChart";
import { PROJECT_MAILTO } from "../site";
import ArticleBody from "./ArticleBody";
import NotFound from "./NotFound";

const sectorColors = {
  "Commerce": "#fb923c",
  "Government": "#60a5fa",
  "Automation": "#a78bfa",
  "Enterprise": "#4ade80",
  "Document": "#f472b6",
  "AI Infrastructure": "#facc15",
  "Applied AI": "#34d399",
};

function getSectorColor(sector) {
  const key = Object.keys(sectorColors).find((k) => sector.includes(k));
  return key ? sectorColors[key] : "#9ca3af";
}

export default function CaseStudyPost() {
  const { slug } = useParams();
  const meta = findMeta("case-studies", slug);
  const { content, loading } = useContent("case-studies", slug, Boolean(meta));
  const accentColor = meta ? getSectorColor(meta.sector) : "#6b7280";

  if (!meta) return <NotFound />;

  const articles = blogs
    .filter((post) => (meta.articles ? meta.articles.includes(post.slug) : post.caseStudy === slug))
    .slice(0, 3);
  const chart = charts[slug];

  return (
    <div style={{ background: "#080808", minHeight: "100vh" }}>
      <div className="max-w-3xl mx-auto px-5 py-16">

        {/* Back */}
        <Link
          to="/case-studies"
          className="inline-flex items-center gap-2 text-sm mb-12 transition-colors duration-200"
          style={{ color: "#6b7280" }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#6b7280")}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
          </svg>
          All case studies
        </Link>

        {/* Meta header */}
        {meta && (
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-5">
              <p className="text-xs font-semibold tracking-widest uppercase" style={{ color: "#6b7280" }}>
                {meta.kind === "project" ? "Personal project" : "Case Study"}
              </p>
              <span
                className="text-[10px] font-bold tracking-widest uppercase px-2 py-1 rounded"
                style={{
                  background: `${accentColor}15`,
                  color: accentColor,
                  border: `1px solid ${accentColor}30`,
                }}
              >
                {meta.sector}
              </span>
            </div>

            <h1
              className="font-black text-white leading-tight mb-5"
              style={{ fontSize: "clamp(1.8rem, 5vw, 3rem)", letterSpacing: "-0.025em" }}
            >
              {meta.title}
            </h1>

            <p className="text-base leading-relaxed mb-6" style={{ color: "#9ca3af" }}>
              {meta.description}
            </p>

            {/* Stack tags */}
            <div className="flex flex-wrap gap-2 mb-8">
              {meta.stack.map((t, i) => (
                <span
                  key={i}
                  className="text-xs font-mono px-3 py-1 rounded-full"
                  style={{
                    background: `${accentColor}10`,
                    color: accentColor,
                    border: `1px solid ${accentColor}25`,
                  }}
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Project covers only repeat the title, so they are kept for cards and link previews. */}
            {meta.image && meta.kind !== "project" && (
              <div className="overflow-hidden rounded-2xl mb-10" style={{ maxHeight: 360 }}>
                <img
                  src={meta.image}
                  alt={meta.title}
                  className="w-full h-full object-cover"
                  style={{ filter: "grayscale(15%) brightness(0.8)" }}
                />
              </div>
            )}

            {/* Divider */}
            <div style={{ height: 1, background: "rgba(255,255,255,0.08)" }} />
          </div>
        )}

        {chart && (
          <div className="card-dark p-6 mb-10">
            <BarChart key={slug} {...chart} />
          </div>
        )}

        {/* Article body */}
        {loading ? (
          <div className="py-20 text-center">
            <div
              className="inline-block w-6 h-6 rounded-full border-2 animate-spin"
              style={{ borderColor: "#333", borderTopColor: "#fff" }}
            />
          </div>
        ) : (
          <ArticleBody content={content} />
        )}

        {articles.length > 0 && (
          <nav aria-label="Related articles" className="mt-16">
            <h2 className="text-white font-bold text-xl mb-4">Related articles</h2>
            <div className="flex flex-col gap-3">
              {articles.map((post) => (
                <Link key={post.slug} to={`/blogs/${post.slug}`} className="card-dark p-5 block text-white font-semibold text-sm">
                  {post.title}
                </Link>
              ))}
            </div>
          </nav>
        )}

        {/* Bottom nav */}
        <div className="mt-16 pt-8" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <p className="text-sm mb-4" style={{ color: "#6b7280" }}>
            Interested in building something similar?
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={PROJECT_MAILTO}
              className="inline-flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-lg transition-all duration-200"
              style={{ background: "#ffffff", color: "#000000" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#e5e7eb")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "#ffffff")}
            >
              Start an AI Project
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
              </svg>
            </a>
            <Link
              to="/case-studies"
              className="inline-flex items-center gap-2 text-sm mt-0 transition-colors duration-200"
              style={{ color: "#6b7280" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#6b7280")}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
              </svg>
              Back to all case studies
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
