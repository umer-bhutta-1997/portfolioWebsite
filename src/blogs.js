import posts from "./blogs_posts/blogs.json";

// Newest first. Array.sort is stable, so posts from the same day keep their order in the file.
export const blogs = [...posts].sort((a, b) => b.date.localeCompare(a.date));

export const designSeries = posts
  .filter((post) => post.seriesPart)
  .sort((a, b) => a.seriesPart - b.seriesPart);

export const topics = [...new Set(blogs.map((post) => post.topic))].sort(
  // Guides before news.
  (a, b) => (a === "AI News") - (b === "AI News") || a.localeCompare(b)
);

export function formatDate(date, month = "long") {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric", month, day: "numeric", timeZone: "UTC",
  });
}

export function relatedPosts(post, count = 3) {
  const sameTopic = blogs.filter((other) => other.topic === post.topic);
  // Read on in series order, then fall back to the design series for small topics.
  const next = designSeries.filter((other) => other.seriesPart > (post.seriesPart ?? 0));
  const ordered = post.seriesPart ? [...next, ...designSeries, ...sameTopic] : [...sameTopic, ...next];
  return [...new Set(ordered)].filter((other) => other.slug !== post.slug).slice(0, count);
}
