// Unified speech playback.
// Order: (1) Kinig's bundled recording of the exact curated text, (2) an on-device voice for the
// language (online voices only if explicitly allowed), (3) nothing: the large text stays on screen.
// One controller, so speech never overlaps; nothing ever plays unless the user taps.

import type { Lang } from "./content";
import { onlyOnline, pickVoice, voiceMatches } from "./speech";

export type VoiceStatus =
  | "idle" | "loading" | "playing-recording" | "speaking" | "done"
  | "no-voice" | "online-only" | "unsupported" | "error";

export type Part = { id?: string; text: string };

export type ManifestEntry = {
  id: string;
  lang: Lang;
  text: string;
  src: string | null;
  status: "ready" | "missing" | "needs-review";
  provenance: string | null;
  review: string;
};
export type Manifest = { version: string; voice: { source: string | null; licence: string | null }; entries: ManifestEntry[] };

/**
 * Recordings for every part, matched by canonical id (when given) or exact text, and always
 * re-checked against the displayed text. Returns null unless every part has a ready recording,
 * so clips are never stitched with device speech or with clips of a different meaning.
 */
export function findRecordings(manifest: Manifest | null, parts: Part[], lang: Lang): ManifestEntry[] | null {
  if (!manifest || !parts.length) return null;
  const out: ManifestEntry[] = [];
  for (const part of parts) {
    // "needs-review" recordings are playable but flagged in settings until a native speaker approves them.
    const ready = manifest.entries.filter((e) => e.lang === lang && e.status !== "missing" && e.src && e.text === part.text);
    const hit = (part.id && ready.find((e) => e.id === part.id)) || ready[0];
    if (!hit) return null;
    out.push(hit);
  }
  return out;
}

export const recordingCoverage = (manifest: Manifest | null, lang: Lang) => {
  const all = manifest?.entries.filter((e) => e.lang === lang) ?? [];
  const playable = all.filter((e) => e.status !== "missing" && e.src);
  return { ready: playable.length, reviewed: playable.filter((e) => e.status === "ready").length, total: all.length };
};

let manifestPromise: Promise<Manifest | null> | null = null;
export function loadManifest(): Promise<Manifest | null> {
  manifestPromise ??= fetch("/voice/manifest.json")
    .then((r) => (r.ok ? (r.json() as Promise<Manifest>) : null))
    .catch(() => null);
  return manifestPromise;
}

// ---------- device voices ----------

/**
 * Voices arrive late and sometimes in batches (on-device first, online later). Wait for a voice in
 * this language through several `voiceschanged` events, up to `ms`, before declaring none.
 */
export function waitForVoices(lang: Lang, ms = 2000): Promise<SpeechSynthesisVoice[]> {
  const has = (v: SpeechSynthesisVoice[]) => v.some((x) => voiceMatches(x.lang, lang));
  const now = speechSynthesis.getVoices();
  if (has(now)) return Promise.resolve(now);
  return new Promise((resolve) => {
    const check = () => {
      const v = speechSynthesis.getVoices();
      if (has(v)) finish(v);
    };
    const finish = (v: SpeechSynthesisVoice[]) => {
      clearTimeout(timer);
      // Some engines expose a minimal speechSynthesis; never let cleanup block playback feedback.
      try { speechSynthesis.removeEventListener("voiceschanged", check); } catch {}
      resolve(v);
    };
    const timer = setTimeout(() => finish(speechSynthesis.getVoices()), ms);
    try { speechSynthesis.addEventListener("voiceschanged", check); } catch {}
  });
}

// ---------- controller ----------

let generation = 0;
let audio: HTMLAudioElement | null = null;

export function stopVoice() {
  generation++;
  if (audio) {
    audio.onended = audio.onerror = null;
    audio.pause();
    audio = null;
  }
  if (typeof window !== "undefined" && "speechSynthesis" in window) speechSynthesis.cancel();
}

export type PlayOptions = { rate: number; allowOnline: boolean; useRecordings: boolean };

export async function play(parts: Part[], lang: Lang, opts: PlayOptions, onStatus: (s: VoiceStatus) => void) {
  stopVoice();
  const gen = generation;
  const live = () => gen === generation;
  onStatus("loading");

  if (opts.useRecordings) {
    const clips = findRecordings(await loadManifest(), parts, lang);
    if (!live()) return;
    if (clips) {
      const ok = await playClips(clips.map((c) => c.src!), live, onStatus);
      if (ok || !live()) return;
      // A recording failed to load or play: fall through to the device voice.
    }
  }
  await speakDevice(parts.map((p) => p.text).join(" "), lang, opts, live, onStatus);
}

function playClips(srcs: string[], live: () => boolean, onStatus: (s: VoiceStatus) => void): Promise<boolean> {
  return new Promise((resolve) => {
    let i = 0;
    const next = () => {
      if (!live()) return resolve(true);
      if (i >= srcs.length) { audio = null; onStatus("done"); return resolve(true); }
      const a = new Audio(srcs[i++]);
      audio = a;
      a.onended = next;
      a.onerror = () => { audio = null; resolve(false); };
      a.play().then(() => live() && onStatus("playing-recording")).catch(() => { audio = null; resolve(false); });
    };
    next();
  });
}

async function speakDevice(text: string, lang: Lang, opts: PlayOptions, live: () => boolean, onStatus: (s: VoiceStatus) => void) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return onStatus("unsupported");
  const all = await waitForVoices(lang);
  if (!live()) return;
  const voice = pickVoice(all, lang, opts.allowOnline);
  if (!voice) return onStatus(onlyOnline(all, lang) ? "online-only" : "no-voice");
  try {
    const u = new SpeechSynthesisUtterance(text);
    u.voice = voice;
    u.lang = voice.lang;
    u.rate = opts.rate;
    u.onstart = () => live() && onStatus("speaking");
    u.onend = () => live() && onStatus("done");
    u.onerror = (e) => live() && onStatus(e.error === "interrupted" || e.error === "canceled" ? "idle" : "error");
    speechSynthesis.speak(u);
  } catch {
    onStatus("error");
  }
}

/** What this device can do for a language, for the settings panel. Never speaks. */
export async function availability(lang: Lang, allowOnline: boolean) {
  const manifest = await loadManifest();
  const recordings = recordingCoverage(manifest, lang);
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return { recordings, device: "unsupported" as const, voiceName: "" };
  const all = await waitForVoices(lang);
  const v = pickVoice(all, lang, allowOnline);
  if (v) return { recordings, device: v.localService ? ("local" as const) : ("online" as const), voiceName: v.name };
  return { recordings, device: onlyOnline(all, lang) ? ("online-only" as const) : ("none" as const), voiceName: "" };
}
