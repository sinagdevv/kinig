// Kinig logo system.
// Wordmark: lowercase "kinig" where the two i-dots are two people in a conversation —
// one forest (the patient), one ochre (the listener). Symbol: the open ear holding a message (Mark).

import { Mark } from "./Mark";

type Tone = "light" | "dark" | "mono";

export function Wordmark({ size = 40, tone = "light", className = "" }: { size?: number; tone?: Tone; className?: string }) {
  return (
    <span className={`wordmark wm-${tone} ${className}`} style={{ fontSize: size }} aria-label="Kinig" role="img">
      <span aria-hidden="true">k</span>
      <span className="wm-i" aria-hidden="true">ı<span className="wm-dot wm-dot-a" /></span>
      <span aria-hidden="true">n</span>
      <span className="wm-i" aria-hidden="true">ı<span className="wm-dot wm-dot-b" /></span>
      <span aria-hidden="true">g</span>
    </span>
  );
}

/** Horizontal lockup: symbol + wordmark. */
export function Lockup({ size = 32, tone = "light" }: { size?: number; tone?: Tone }) {
  return (
    <span className={`lockup wm-${tone}`}>
      <Mark size={Math.round(size * 1.05)} />
      <Wordmark size={size} tone={tone} />
    </span>
  );
}
