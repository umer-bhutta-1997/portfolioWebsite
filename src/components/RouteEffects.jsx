import { useEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { getPageMeta } from "../seo";

// Keeps the tab title and scroll position right when moving between pages.
export default function RouteEffects() {
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();
  const previousPath = useRef(null);

  useEffect(() => {
    const { title, description } = getPageMeta(pathname);
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [pathname]);

  useEffect(() => {
    const cameFrom = previousPath.current;
    previousPath.current = pathname;
    if (hash) {
      // Jump straight there from another page; glide when already on it.
      const behavior = cameFrom === pathname ? "smooth" : "instant";
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior });
    } else if (cameFrom !== null && navigationType !== "POP") {
      // Back/forward keeps the position the browser restores.
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [pathname, hash, key, navigationType]);

  return null;
}
