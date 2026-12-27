import type { Lang } from "./content";

// Interface preferences only. Nothing the patient says is ever stored.
export type Mode = "standard" | "simple" | "yesno";

export type Prefs = {
  lang: Lang;
  /** Board layout. Chosen by or with the patient, never inferred from a diagnosis. */
  mode: Mode;
  /** Large display: bigger pictograms and message text for bedside tablets. */
  large: boolean;
  /** Show curated messages in both languages at once. */
  bilingual: boolean;
  textScale: 1 | 1.25 | 1.5;
  contrast: boolean;
  reduceMotion: boolean;
  hand: "left" | "right";
  assisted: boolean;
  autoSpeak: boolean;
  rate: number;
  scan: boolean;
  scanMs: number;
  /** Online voices may send the patient's words to a voice provider; off unless chosen. */
  onlineVoice: boolean;
  /** Prefer Kinig's bundled recordings of curated phrases when they exist. */
  recordings: boolean;
};

export const DEFAULT_PREFS: Prefs = {
  lang: "en",
  mode: "standard",
  large: false,
  bilingual: true,
  textScale: 1,
  contrast: false,
  reduceMotion: false,
  hand: "right",
  assisted: false,
  autoSpeak: false,
  rate: 0.9,
  scan: false,
  scanMs: 1500,
  onlineVoice: false,
  recordings: true,
};

const KEY = "kinig:prefs:v1";
const ENUMS: Partial<Record<keyof Prefs, readonly unknown[]>> = {
  lang: ["en", "fil"],
  mode: ["standard", "simple", "yesno"],
  hand: ["left", "right"],
  textScale: [1, 1.25, 1.5],
};

export function parsePrefs(raw: string | null): Prefs {
  if (!raw) return DEFAULT_PREFS;
  try {
    const saved = JSON.parse(raw) as Record<string, unknown>;
    // v1.0 stored `simple: true`.
    if (saved.simple === true && saved.mode === undefined) saved.mode = "simple";
    // Only accept known keys of the right type and value.
    const out = { ...DEFAULT_PREFS };
    for (const k of Object.keys(DEFAULT_PREFS) as (keyof Prefs)[]) {
      const v = saved[k];
      if (typeof v !== typeof DEFAULT_PREFS[k]) continue;
      if (ENUMS[k] && !ENUMS[k]!.includes(v)) continue;
      (out as Record<string, unknown>)[k] = v;
    }
    return out;
  } catch {
    return DEFAULT_PREFS;
  }
}

export function loadPrefs(): Prefs {
  try {
    return parsePrefs(localStorage.getItem(KEY));
  } catch {
    return DEFAULT_PREFS;
  }
}

export function savePrefs(p: Prefs) {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    // Private mode or blocked storage: preferences just won't persist.
  }
}
