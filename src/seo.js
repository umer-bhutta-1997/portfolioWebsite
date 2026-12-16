import blogs from "./blogs_posts/blogs.json";
import caseStudies from "./case_studies/case_studies.json";
import { findMeta } from "./content";

const NAME = "Umer Bhutta";

const staticPages = {
  "/": {
    title: `${NAME} | Lead AI Engineer for RAG, AI Agents & Automation`,
    description:
      "Muhammad Umer Bhutta is an AI engineer building production RAG systems, LLM agents, document intelligence and automation. Available for remote projects.",
  },
  "/blogs": {
    title: `AI System Design, RAG & Agents Guides | ${NAME}`,
    description:
      "Practical guides to AI system design, RAG, AI agents, prompt engineering and fine-tuning. New to AI architecture? Start with the five-part beginner series.",
  },
  "/case-studies": {
    title: `AI Case Studies & Projects | ${NAME}`,
    description:
      "Case studies and projects on enterprise RAG, AI agents, document OCR, LLM evaluation, fine-tuning and running models locally.",
  },
  "/contact": {
    title: `Discuss an AI Project or Book a Call | ${NAME}`,
    description:
      "Tell Umer Bhutta about your AI project or ask for a 30-minute call. AI agents, RAG, document automation, model training and evaluation.",
  },
  "/projects/autocoder": {
    title: `Autocoder | ${NAME}`,
    description: "Autocoder, an AI project by Muhammad Umer Bhutta.",
    unlisted: true,
  },
};

const notFound = {
  title: `Page not found | ${NAME}`,
  description: "This page does not exist.",
  noindex: true,
};

export function getPageMeta(pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (staticPages[path]) return { type: "website", image: "/covers/home.jpg", largeImage: true, ...staticPages[path] };

  const [, collection, slug, extra] = path.split("/");
  const item = extra === undefined ? findMeta(collection, slug) : undefined;
  if (!item) return notFound;
  return {
    type: "article",
    title: `${item.title} | ${NAME}`,
    // Search results cut off at roughly 160 characters.
    description: item.metaDescription ?? item.description,
    // Unsplash resizes on request: ask for the size link previews expect.
    image: item.image?.replace("w=800", "w=1200&h=630"),
    largeImage: true,
    date: item.date,
  };
}

export const allPaths = [
  ...Object.keys(staticPages),
  ...blogs.map((b) => `/blogs/${b.slug}`),
  ...caseStudies.map((c) => `/case-studies/${c.slug}`),
];
