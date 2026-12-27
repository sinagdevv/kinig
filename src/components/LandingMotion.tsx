"use client";

import { useEffect } from "react";

/**
 * Landing-page motion, all opt-in and compositor-friendly:
 * - [data-reveal] sections fade/rise once when they enter the viewport (one shared IntersectionObserver);
 * - in-page anchor links scroll smoothly (no global scroll-behavior; wheel and touch stay native).
 * Nothing runs with reduced motion; without JS everything is simply visible.
 */
export function LandingMotion() {
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const html = document.documentElement;
    html.classList.add("motion-ok");

    const reveal = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) {
          e.target.classList.add("is-in");
          reveal.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0 },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => reveal.observe(el));

    // Smooth scrolling only for in-page anchor links (not a global scroll-behavior, which can turn
    // wheel and touch scrolling into main-thread animations on some devices).
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a[href^="#"]');
      const target = a && document.querySelector(a.getAttribute("href")!);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      history.pushState(null, "", a.getAttribute("href"));
    };
    document.addEventListener("click", onClick);

    return () => {
      reveal.disconnect();
      document.removeEventListener("click", onClick);
      html.classList.remove("motion-ok");
    };
  }, []);
  return null;
}
