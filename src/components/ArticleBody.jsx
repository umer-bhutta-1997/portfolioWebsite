import { Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";
import { slugify } from "../markdown";

const proseColors = {
  "--tw-prose-body": "#b4b4bd",
  "--tw-prose-headings": "#ffffff",
  "--tw-prose-lead": "#b4b4bd",
  "--tw-prose-links": "#ffffff",
  "--tw-prose-bold": "#ffffff",
  "--tw-prose-counters": "#9ca3af",
  "--tw-prose-bullets": "#6b7280",
  "--tw-prose-hr": "rgba(255,255,255,0.08)",
  "--tw-prose-quotes": "#b4b4bd",
  "--tw-prose-quote-borders": "rgba(255,255,255,0.15)",
  "--tw-prose-captions": "#9ca3af",
  "--tw-prose-code": "#e2e8f0",
  "--tw-prose-pre-code": "#e2e8f0",
  "--tw-prose-pre-bg": "#111111",
  "--tw-prose-th-borders": "rgba(255,255,255,0.1)",
  "--tw-prose-td-borders": "rgba(255,255,255,0.06)",
};

const textOf = (node) => node.value ?? (node.children ?? []).map(textOf).join("");

function heading(Tag) {
  return function Heading({ node, children }) {
    return <Tag id={slugify(textOf(node))} className="scroll-mt-24">{children}</Tag>;
  };
}

const components = {
  // The page header holds the only h1.
  h1: heading("h2"),
  h2: heading("h2"),
  h3: heading("h3"),
  a({ href = "", children }) {
    if (href.startsWith("/")) return <Link to={href}>{children}</Link>;
    const external = /^https?:/.test(href);
    return (
      <a href={href} {...(external && { target: "_blank", rel: "noopener noreferrer" })}>
        {children}
      </a>
    );
  },
  img({ src, alt }) {
    return <img src={src} alt={alt} loading="lazy" className="mx-auto rounded-2xl" />;
  },
  table({ children }) {
    return (
      <div className="overflow-x-auto">
        <table>{children}</table>
      </div>
    );
  },
};

export default function ArticleBody({ content }) {
  return (
    <article className="prose prose-invert max-w-none" style={proseColors}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight]}
        components={components}
      >
        {content}
      </ReactMarkdown>
    </article>
  );
}
