import { useState } from "react";
import { Link } from "react-router-dom";
import { blogs, designSeries, formatDate, topics } from "../blogs";

export default function BlogList() {
  const [searchTerm, setSearchTerm] = useState("");
  const [topic, setTopic] = useState(null);

  const term = searchTerm.trim().toLowerCase();
  const filtered = blogs.filter(
    (post) =>
      (!topic || post.topic === topic) &&
      `${post.title} ${post.description} ${post.topic}`.toLowerCase().includes(term)
  );

  return (
    <div style={{ background: "#080808", minHeight: "100vh" }}>
      <div className="max-w-4xl mx-auto px-5 py-20">
        <header className="mb-14">
          <p className="text-xs font-semibold tracking-widest uppercase mb-3 text-gray-400">Writing</p>
          <h1
            className="font-black text-white leading-none mb-4"
            style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", letterSpacing: "-0.03em" }}
          >
            AI engineering, <span className="text-gray-500">explained.</span>
          </h1>
          <p className="text-gray-400 max-w-xl leading-relaxed">
            Practical guides to AI system design, RAG, agents and fine-tuning.
          </p>
        </header>

        <section aria-labelledby="start-here" className="card-dark p-6 sm:p-8 mb-14">
          <h2 id="start-here" className="text-white font-bold text-xl mb-1">New to AI system design? Start here</h2>
          <p className="text-gray-400 text-sm mb-6">Five short guides, from the basics to production.</p>
          <ol className="flex flex-col gap-4">
            {designSeries.map((post) => (
              <li key={post.slug}>
                <Link to={`/blogs/${post.slug}`} className="group flex gap-4">
                  <span className="font-mono text-sm pt-0.5" style={{ color: "#4ade80" }}>{post.seriesPart}</span>
                  <span className="text-white font-medium group-hover:underline underline-offset-4">{post.title}</span>
                </Link>
              </li>
            ))}
          </ol>
        </section>

        <div className="flex flex-col gap-5 mb-4">
          <input
            type="search"
            aria-label="Search articles"
            placeholder="Search articles"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full sm:max-w-sm px-4 py-3 rounded-xl text-sm text-white bg-white/5 border border-white/10 placeholder-gray-400 focus:outline-none focus:border-white/40"
          />
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by topic">
            {[null, ...topics].map((name) => (
              <button
                key={name ?? "all"}
                type="button"
                aria-pressed={topic === name}
                onClick={() => setTopic(name)}
                className={`px-3 py-1.5 rounded-full text-sm border transition-colors ${
                  topic === name
                    ? "bg-white text-black border-white"
                    : "text-gray-300 border-white/15 hover:border-white/40"
                }`}
              >
                {name ?? "All topics"}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col">
          {filtered.map((post) => (
            <Link
              key={post.slug}
              to={`/blogs/${post.slug}`}
              className="group flex flex-col sm:flex-row gap-5 py-8 border-b border-white/5"
            >
              <img
                src={post.image}
                alt=""
                loading="lazy"
                width="150"
                height="84"
                className="flex-shrink-0 rounded-xl object-cover"
                style={{ width: 150, height: 84 }}
              />
              <div className="min-w-0">
                <p className="text-xs mb-2 text-gray-400">
                  {post.topic} · <time dateTime={post.date}>{formatDate(post.date, "short")}</time>
                </p>
                <h2 className="font-bold text-white mb-2 leading-snug text-lg group-hover:underline underline-offset-4">
                  {post.title}
                </h2>
                <p className="text-sm leading-relaxed line-clamp-2 text-gray-400">{post.description}</p>
              </div>
            </Link>
          ))}
        </div>
        {filtered.length === 0 && (
          <p className="py-16 text-center text-sm text-gray-400">No articles match. Try another word or topic.</p>
        )}
      </div>
    </div>
  );
}
