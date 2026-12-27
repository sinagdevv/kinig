"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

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

/**
 * Mounts heavy demos at the first idle moment after load (so the work is done before the visitor scrolls),
 * or earlier if they approach the viewport.
 * The placeholder reserves the height, so nothing shifts when the demo arrives.
 */
export function Deferred({ placeholder, children }: { placeholder: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (show) return;
    const el = ref.current;
    const io = new IntersectionObserver((e) => e.some((x) => x.isIntersecting) && setShow(true), { rootMargin: "600px 0px" });
    if (el) io.observe(el);
    const hasIdle = "requestIdleCallback" in window;
    const idle = hasIdle ? requestIdleCallback(() => setShow(true), { timeout: 1500 }) : window.setTimeout(() => setShow(true), 1200);
    return () => {
      io.disconnect();
      if (hasIdle) cancelIdleCallback(idle); else clearTimeout(idle);
    };
  }, [show]);
  return <div ref={ref} className={show ? undefined : placeholder}>{show ? children : null}</div>;
}
