import { useEffect, useState } from "react";
import { getLoadedContent, loadContent } from "./content";

export default function useContent(collection, slug, known) {
  const [, setTick] = useState(0);
  const [failedSlug, setFailedSlug] = useState(null);
  const content = known ? getLoadedContent(collection, slug) : undefined;

  useEffect(() => {
    if (!known || getLoadedContent(collection, slug) !== undefined) return;
    let active = true;
    loadContent(collection, slug)
      .then(() => active && setTick((n) => n + 1))
      .catch(() => active && setFailedSlug(slug));
    return () => { active = false; };
  }, [collection, slug, known]);

  if (failedSlug === slug) {
    return { loading: false, content: "Unable to load this page. Please refresh and try again." };
  }
  return { loading: content === undefined, content };
}
