import blogs from "./blogs_posts/blogs.json";
import caseStudies from "./case_studies/case_studies.json";
import { stripLeadingTitle } from "./markdown";

const files = {
  ...import.meta.glob("/src/blogs_posts/*.md", { query: "?raw", import: "default" }),
  ...import.meta.glob("/src/case_studies/*.md", { query: "?raw", import: "default" }),
};

const collections = {
  blogs: { dir: "/src/blogs_posts", items: blogs },
  "case-studies": { dir: "/src/case_studies", items: caseStudies },
};

const cache = new Map();

export function findMeta(collection, slug) {
  return collections[collection]?.items.find((item) => item.slug === slug);
}

// Markdown that is already loaded, or undefined. Lets pre-built pages render without a spinner.
export function getLoadedContent(collection, slug) {
  return cache.get(`${collection}/${slug}`);
}

export async function loadContent(collection, slug) {
  const key = `${collection}/${slug}`;
  if (!cache.has(key)) {
    cache.set(key, stripLeadingTitle(await files[`${collections[collection].dir}/${slug}.md`]()));
  }
  return cache.get(key);
}

// Loads the article behind a URL, if there is one, before the page is rendered.
export async function preloadPath(path) {
  const [, collection, slug] = path.split("/");
  if (slug && findMeta(collection, slug)) await loadContent(collection, slug);
}
