"use client";

import { useEffect, useRef, useState } from "react";
import { Mark } from "./Mark";
import { Wordmark } from "./Brand";

// Decided before first paint by an inline script, so a returning visitor never sees a flash.
// Plays once per browser session, never with reduced motion, never outside the landing page.
export const INTRO_GATE = `try{var d=document.documentElement;if(!sessionStorage.getItem('kinig:intro')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){d.dataset.intro='play';sessionStorage.setItem('kinig:intro','1');}}catch(e){}`;

const DURATION = 4200;

/** "The space between words": signals → wordmark → listening symbol → page. Silent, skippable, non-blocking. */
export function Intro() {
  const [on, setOn] = useState(false);
  const endRef = useRef<() => void>(() => {});

  useEffect(() => {
    const html = document.documentElement;
    if (html.dataset.intro !== "play") return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOn(true);
    const end = () => {
      if (html.dataset.intro !== "play") return;
      // Hand over to the page: the brand and headline settle in, then the flag is removed.
      html.dataset.intro = "settle";
      setOn(false);
      window.setTimeout(() => { if (html.dataset.intro === "settle") delete html.dataset.intro; }, 700);
    };
    const timer = window.setTimeout(end, DURATION);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && end();
    window.addEventListener("keydown", onKey);
    endRef.current = end;
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <>
      <div className="intro" aria-hidden="true" data-testid="intro">
        <div className="intro-stage">
          <span className="intro-signal s1" />
          <span className="intro-signal s2" />
          <span className="intro-signal s3" />
          <span className="intro-signal s4" />
          <span className="intro-signal s5" />
          <span className="intro-signal s6" />
          <Wordmark size={96} tone="dark" className="intro-wordmark" />
          <span className="intro-mark"><Mark size={120} /></span>
        </div>
      </div>
      <button
        className="intro-skip"
        data-testid="intro-skip"
        onClick={() => endRef.current()}
        tabIndex={on ? 0 : -1}
      >
        Skip intro
      </button>
    </>
  );
}
