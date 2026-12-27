"use client";

import { Pause, Play, Square } from "lucide-react";
import { useEffect, useRef, useState, type RefObject } from "react";
import { useKinig } from "./store";

const visible = (el: Element) => {
  const r = (el as HTMLElement).getBoundingClientRect();
  return r.width > 0 && r.height > 0 && !(el as HTMLButtonElement).disabled;
};

/**
 * Single-switch scanning: choices are highlighted one at a time; Space or Enter picks the
 * highlighted one. Esc pauses. Works with any switch interface that sends Space or Enter.
 */
export function Scanner({ root }: { root: RefObject<HTMLElement | null> }) {
  const { prefs, setPref, t } = useKinig();
  const [paused, setPaused] = useState(false);
  const idx = useRef(-1);
  const current = useRef<Element | null>(null);

  useEffect(() => {
    if (!prefs.scan) return;
    const items = () => {
      const dialogs = document.querySelectorAll("dialog[open]");
      const scope = dialogs.length ? dialogs[dialogs.length - 1] : root.current;
      return scope ? [...scope.querySelectorAll("[data-scan]")].filter(visible) : [];
    };
    const mark = (el: Element | null) => {
      current.current?.classList.remove("scan-on");
      current.current = el;
      if (!el) return;
      el.classList.add("scan-on");
      (el as HTMLElement).focus({ preventScroll: true });
      el.scrollIntoView({ block: "nearest" });
    };
    const step = () => {
      if (paused) return;
      const list = items();
      if (!list.length) return mark(null);
      idx.current = (idx.current + 1) % list.length;
      mark(list[idx.current]);
    };
    const timer = window.setInterval(step, prefs.scanMs);
    if (!paused && idx.current === -1) step();

    const onKey = (e: KeyboardEvent) => {
      // Leave keys alone where nothing is scannable (e.g. the caregiver settings dialog).
      if (!items().length) return;
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        setPaused((p) => !p);
        return;
      }
      if (e.key !== " " && e.key !== "Enter") return;
      e.preventDefault();
      e.stopPropagation();
      if (e.repeat) return;
      if (paused) return setPaused(false);
      const el = current.current;
      if (el && el.isConnected) {
        el.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
        // Restart from the top of whatever is on screen now.
        idx.current = -1;
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("keydown", onKey, true);
    };
  }, [prefs.scan, prefs.scanMs, paused, root]);

  useEffect(() => {
    if (prefs.scan) return;
    current.current?.classList.remove("scan-on");
    current.current = null;
    idx.current = -1;
  }, [prefs.scan]);

  if (!prefs.scan) return null;
  return (
    <div className="scanbar" role="region" aria-label={t("scan")}>
      <span className="scanbar-label" aria-live="polite">{paused ? t("paused") : t("scanning")}</span>
      <button className="btn" data-scan onClick={() => setPaused((p) => !p)}>
        {paused ? <Play aria-hidden /> : <Pause aria-hidden />} {paused ? t("resume") : t("pause")}
      </button>
      <button className="btn" onClick={() => { setPaused(false); setPref("scan", false); }}>
        <Square aria-hidden /> {t("stopScan")}
      </button>
    </div>
  );
}
