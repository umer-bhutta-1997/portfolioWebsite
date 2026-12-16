export function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .trim()
    .replace(/[\s-]+/g, "-");
}

// Older articles repeat their title and cover image, which the page header already shows.
export function stripLeadingTitle(markdown) {
  return markdown.replace(/^\s*# [^\n]+\r?\n(\s*!\[[^\]]*\]\([^\n]*\)[ \t]*\r?\n)?/, "");
}

const plainText = (inline) =>
  inline
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[*`]/g, "")
    .trim();

// Second-level headings for the table of contents, ignoring code blocks.
export function getSections(markdown) {
  const withoutCode = markdown.replace(/^(```|~~~)[\s\S]*?^\1/gm, "");
  return [...withoutCode.matchAll(/^## +(.+?)\s*$/gm)].map(([, heading]) => {
    const text = plainText(heading);
    return { text, id: slugify(text) };
  });
}

export function readingMinutes(markdown) {
  return Math.max(1, Math.round(markdown.split(/\s+/).length / 220));
}
