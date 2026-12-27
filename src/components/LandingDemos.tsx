"use client";

import { useEffect, useRef, useState } from "react";
import type { Mode } from "@/lib/prefs";
import { BodyView } from "./BodyView";
import { Board, QuickRow, SimpleBoard, YesNoBoard } from "./Communicate";
import { MessagePanel } from "./Message";
import { KinigProvider } from "./store";

// Every demo here runs in its own isolated provider: nothing reaches the real app or storage.


export function BodyDemo() {
  return (
    <KinigProvider isolated initialPrefs={{ lang: "en", bilingual: true }}>
      <div className="preview preview-body">
        <MessagePanel loopEnabled={false} />
        <BodyView />
      </div>
    </KinigProvider>
  );
}

const MODES: { id: Mode | "scan"; label: string; note: string }[] = [
  { id: "standard", label: "Full board", note: "Eight topics, sentence builder and alphabet. Any phrase in two taps." },
  { id: "simple", label: "Simple", note: "Six large choices, including Wait." },
  { id: "yesno", label: "Yes / No", note: "Four very large answers: Yes, No, Not sure, Wait." },
  { id: "scan", label: "Scanning", note: "Choices light up in turn. One switch or key selects. Here, use the Select button." },
];

export function ModesDemo() {
  const [mode, setMode] = useState<(typeof MODES)[number]["id"]>("simple");
  const current = MODES.find((m) => m.id === mode)!;
  return (
    <div className="modes-demo">
      <div className="segmented" role="group" aria-label="Choose a board to try">
        {MODES.map((m) => (
          <button key={m.id} aria-pressed={mode === m.id} onClick={() => setMode(m.id)}>{m.label}</button>
        ))}
      </div>
      <p className="hint">{current.note}</p>
      <KinigProvider key={mode} isolated initialPrefs={{ lang: "en", bilingual: true, mode: mode === "scan" ? "simple" : mode }}>
        <div className="preview">
          <MessagePanel loopEnabled={false} />
          <div className="preview-board">
            {mode === "standard" && <><QuickRow /><Board /></>}
            {mode === "simple" && <SimpleBoard />}
            {mode === "yesno" && <YesNoBoard />}
            {mode === "scan" && <ScanDemo />}
          </div>
        </div>
      </KinigProvider>
    </div>
  );
}

/** Visual scanning demonstration with an on-screen Select button standing in for a switch. */
function ScanDemo() {
  const box = useRef<HTMLDivElement>(null);
  const idx = useRef(-1);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver((e) => setVisible(e[0].isIntersecting));
    if (box.current) io.observe(box.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    // Only cycles while on screen and not paused.
    if (paused || !visible) return;
    const t = window.setInterval(() => {
      const items = [...(box.current?.querySelectorAll("[data-scan]") ?? [])];
      items.forEach((el) => el.classList.remove("scan-on"));
      if (!items.length) return;
      idx.current = (idx.current + 1) % items.length;
      items[idx.current].classList.add("scan-on");
    }, 1300);
    return () => window.clearInterval(t);
  }, [paused, visible]);
  const select = () => box.current?.querySelector<HTMLElement>(".scan-on")?.click();
  return (
    <div className="scan-demo">
      <div ref={box}><SimpleBoard /></div>
      <div className="scan-demo-bar">
        <button className="btn btn-primary btn-xl" onClick={select}>Select (the switch)</button>
        <button className="btn" onClick={() => setPaused((p) => !p)}>{paused ? "Resume" : "Pause"}</button>
      </div>
    </div>
  );
}

