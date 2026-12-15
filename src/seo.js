import blogs from "./blogs_posts/blogs.json";
import caseStudies from "./case_studies/case_studies.json";
import { findMeta } from "./content";

const NAME = "Umer Bhutta";

const staticPages = {
  "/": {
    title: `${NAME} | AI Engineer for RAG, LLM Agents & Automation`,
    description:
      "Muhammad Umer Bhutta is an AI engineer building production RAG systems, LLM agents, document intelligence and automation. Available for remote projects.",
  },
  "/blogs": {
    title: `AI Engineering Articles | ${NAME}`,
    description:
      "Practical articles on RAG, LLM agents, fine-tuning, prompt engineering and building production AI systems.",
  },
  "/case-studies": {
    title: `AI Case Studies | ${NAME}`,
    description:
      "Case studies on enterprise RAG, AI agents, document OCR, vision-based automation and LLM infrastructure.",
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
  if (staticPages[path]) return { type: "website", image: "/picture.jpg", ...staticPages[path] };

  const [, collection, slug, extra] = path.split("/");
  const item = extra === undefined ? findMeta(collection, slug) : undefined;
  if (!item) return notFound;
  return {
    type: "article",
    title: `${item.title} | ${NAME}`,
    description: item.description,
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
