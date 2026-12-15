import { useParams, Link } from "react-router-dom";
import { findMeta } from "../content";
import useContent from "../useContent";
import { designSeries, formatDate, relatedPosts } from "../blogs";
import { getSections, readingMinutes } from "../markdown";
import { LINKEDIN, PERSON, PROJECT_MAILTO } from "../site";
import ArticleBody from "./ArticleBody";
import NotFound from "./NotFound";

function Contents({ sections }) {
  if (sections.length < 3) return null;
  return (
    <details className="card-dark p-5 mb-10">
      <summary className="cursor-pointer text-sm font-semibold text-white">In this article</summary>
      <ul className="mt-4 flex flex-col gap-2">
        {sections.map(({ id, text }) => (
          <li key={id}>
            <a href={`#${id}`} className="text-sm text-gray-400 hover:text-white transition-colors">{text}</a>
          </li>
        ))}
      </ul>
    </details>
  );
}

function ArticleFooter({ post }) {
  const caseStudy = post.caseStudy && findMeta("case-studies", post.caseStudy);
  return (
    <div className="mt-16 flex flex-col gap-10">
      <div className="card-dark p-6 sm:p-8">
        <h2 className="text-white font-bold text-xl mb-2">Building something like this?</h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-5">
          I help teams design and ship RAG systems, AI agents and document automation. Tell me what you are
          working on.
        </p>
        <div className="flex flex-wrap gap-3">
          <a href={PROJECT_MAILTO} className="btn-white">Discuss your project</a>
          {caseStudy && (
            <Link to={`/case-studies/${caseStudy.slug}`} className="btn-ghost">See a related case study</Link>
          )}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <img src="/picture.jpg" alt={PERSON} width="56" height="56" loading="lazy" className="w-14 h-14 rounded-full object-cover" />
        <p className="text-sm text-gray-400 leading-relaxed">
          <Link to="/#about" className="text-white font-semibold hover:underline">{PERSON}</Link> is an AI engineer
          in Islamabad with a Master&apos;s in Artificial Intelligence.{" "}
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="text-gray-300 underline underline-offset-2 hover:text-white">
            Connect on LinkedIn
          </a>
        </p>
      </div>

      <nav aria-label="Related articles">
        <h2 className="text-white font-bold text-xl mb-4">Keep reading</h2>
        <div className="flex flex-col gap-3">
          {relatedPosts(post).map((other) => (
            <Link key={other.slug} to={`/blogs/${other.slug}`} className="card-dark p-5 block">
              <span className="block text-white font-semibold text-sm">{other.title}</span>
              <span className="block text-gray-400 text-sm mt-1 line-clamp-2">{other.description}</span>
            </Link>
          ))}
        </div>
        <Link to="/blogs" className="inline-block text-sm text-gray-400 hover:text-white mt-6 transition-colors">
          ← All articles
        </Link>
      </nav>
    </div>
  );
}

export default function BlogPost() {
  const { slug } = useParams();
  const post = findMeta("blogs", slug);
  const { content, loading } = useContent("blogs", slug, Boolean(post));

  if (!post) return <NotFound />;

  return (
    <div style={{ background: "#080808", minHeight: "100vh" }}>
      <div className="max-w-3xl mx-auto px-5 py-16">
        <Link to="/blogs" className="inline-block text-sm text-gray-400 hover:text-white mb-12 transition-colors">
          ← All articles
        </Link>

        <header className="mb-10">
          <p className="text-xs font-semibold tracking-widest uppercase mb-4 text-gray-400">
            {post.topic}
            {post.seriesPart && ` · Part ${post.seriesPart} of ${designSeries.length}`}
          </p>
          <h1
            className="font-black text-white leading-tight mb-5"
            style={{ fontSize: "clamp(1.8rem, 5vw, 3rem)", letterSpacing: "-0.025em" }}
          >
            {post.title}
          </h1>
          <p className="text-sm text-gray-400 mb-8">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            {" · "}
            {post.author}
            {content && ` · ${readingMinutes(content)} min read`}
          </p>
          {post.image && (
            <img
              src={post.image}
              alt=""
              className="w-full rounded-2xl object-cover"
              style={{ maxHeight: 360 }}
            />
          )}
        </header>

        {post.topic === "AI News" && (
          <p className="text-sm text-gray-300 mb-10 px-4 py-3 rounded-xl" style={{ background: "rgba(251,146,60,0.08)", border: "1px solid rgba(251,146,60,0.25)" }}>
            This article describes AI news as of {formatDate(post.date)}. Models, prices and rankings may have
            changed since.
          </p>
        )}

        {loading ? (
          <p className="py-20 text-center text-gray-400">Loading article…</p>
        ) : (
          <>
            <Contents sections={getSections(content)} />
            <ArticleBody content={content} />
            <ArticleFooter post={post} />
          </>
        )}
      </div>
    </div>
  );
}
