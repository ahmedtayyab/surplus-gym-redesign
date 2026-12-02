import { useEffect } from "react";

/**
 * Sets document title + robots. The redesign of a real business is an uncommissioned demo,
 * so all business pages are noindex; only the case study may be indexed.
 */
export function useMeta(title: string, opts: { index?: boolean; description?: string } = {}) {
  useEffect(() => {
    document.title = title;
    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!robots) { robots = document.createElement("meta"); robots.name = "robots"; document.head.appendChild(robots); }
    robots.content = opts.index ? "index, follow" : "noindex, nofollow";
    if (opts.description) {
      const d = document.querySelector<HTMLMetaElement>('meta[name="description"]');
      if (d) d.content = opts.description;
    }
  }, [title, opts.index, opts.description]);
}
