"use client";

import { useEffect, useRef, useState } from "react";

type RevealState = "static" | "hidden" | "shown";

/**
 * Scroll-reveal state that never hides content by default.
 *
 * Elements render visible on the server and on first paint. Only elements that
 * are still below the fold once the page has hydrated are hidden, and they are
 * revealed as they scroll into view. The large top margin also reveals anything a
 * fast scroll or anchor link jumps past. Slow or failed JavaScript can therefore
 * never leave the page blank.
 */
export function useScrollReveal<T extends Element>({
  once = true,
  rootMargin = "100000px 0px -60px 0px",
}: { once?: boolean; rootMargin?: string } = {}) {
  const ref = useRef<T>(null);
  const [state, setState] = useState<RevealState>("static");

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (!entry) return;
        if (entry.isIntersecting) {
          setState((current) => (current === "hidden" ? "shown" : current));
          if (once) observer.disconnect();
        } else if (entry.boundingClientRect.top >= window.innerHeight) {
          setState("hidden");
        }
      },
      { rootMargin },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [once, rootMargin]);

  return { ref, state };
}
