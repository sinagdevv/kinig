// Deterministic message composition. Same selections in, same words out — no inference,
// no embellishment, no severity or diagnosis. Each function returns both languages so a
// message survives a language switch without re-translation.

import {
  ANSWERS, ASKS, FEEL_EMOTIONS, FEEL_STATES, NEEDS, SENSATIONS, STARTERS, WANTS,
  regionById, type Item, type Lang, type Starter, type T,
} from "./content";

/** Message on screen. Typed text is kept exactly as entered, in every language. */
/** `id` is the canonical phrase id for curated phrases (used to find an exact recording). */
export type Message = { text: T | string; urgent?: boolean; id?: string };

export const textOf = (m: Message, lang: Lang) => (typeof m.text === "string" ? m.text : m.text[lang]);

const both = (f: (lang: Lang) => string): T => ({ en: f("en"), fil: f("fil") });

export function joinList(items: string[], lang: Lang): string {
  const and = lang === "en" ? "and" : "at";
  if (items.length <= 1) return items[0] ?? "";
  return `${items.slice(0, -1).join(", ")} ${and} ${items[items.length - 1]}`;
}

const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

export type BodySelection = { regions: string[]; sensation?: string; intensity?: number };

function parts(sel: BodySelection) {
  const regions = sel.regions.map(regionById).filter((r) => r !== undefined);
  const sensation = SENSATIONS.find((s) => s.id === sel.sensation);
  return { regions, sensation, intensity: sel.intensity };
}

/** First-person message the patient shows or speaks. Empty when nothing is selected. */
export function bodyMessage(sel: BodySelection): T {
  const { regions, sensation, intensity } = parts(sel);
  return both((lang) => {
    let s = "";
    if (sensation && regions.length) {
      const places = lang === "en"
        ? joinList(regions.map((r) => r.in.en), "en")
        : joinList(regions.map((r) => lower(r.label.fil)), "fil");
      s = sensation.say[lang].replace("{p}", places);
    } else if (sensation) {
      s = sensation.alone[lang];
    } else if (regions.length) {
      const list = joinList(regions.map((r) => lower(r.label[lang])), lang);
      s = lang === "en" ? `This area: ${list}.` : `Ang bahaging ito: ${list}.`;
    }
    if (intensity !== undefined && s) {
      s += lang === "en" ? ` Intensity: ${intensity} out of 10.` : ` Tindi: ${intensity} sa 10.`;
    }
    return s;
  });
}

/** Third-person summary for the caregiver. States only what was selected. */
export function bodySummary(sel: BodySelection): T {
  const { regions, sensation, intensity } = parts(sel);
  return both((lang) => {
    const labels = regions.map((r) => lower(r.label[lang]));
    let s = "";
    if (sensation && labels.length) {
      s = lang === "en"
        ? `The patient indicated ${sensation.noun.en} in ${joinList(labels.map((l) => `the ${l}`), "en")}.`
        : `Ipinahiwatig ng pasyente ang ${sensation.noun.fil} sa ${joinList(labels, "fil")}.`;
    } else if (sensation) {
      s = lang === "en" ? `The patient indicated ${sensation.noun.en}. No location selected.` : `Ipinahiwatig ng pasyente ang ${sensation.noun.fil}. Walang napiling bahagi ng katawan.`;
    } else if (labels.length) {
      s = lang === "en" ? `The patient selected: ${labels.join(", ")}. No sensation selected.` : `Pinili ng pasyente: ${labels.join(", ")}. Walang napiling pakiramdam.`;
    }
    if (intensity !== undefined && s) {
      s += lang === "en" ? ` Patient-reported intensity: ${intensity} out of 10.` : ` Tindi ayon sa pasyente: ${intensity} sa 10.`;
    }
    return s;
  });
}

// ---------- Sentence builder ----------

export type Builder = {
  starter?: Starter;
  /** a complete item (state, emotion, need, want, question, answer) */
  item?: string;
  /** a sensation, which can take a location */
  sensation?: string;
  location?: string;
};

export function itemsFor(starter: Starter): Item[] {
  switch (starter) {
    case "feel": return [...FEEL_STATES, ...FEEL_EMOTIONS];
    case "need": return NEEDS;
    case "want": return WANTS;
    case "ask": return ASKS;
    case "answer": return ANSWERS;
  }
}

export type Built = { text: T; complete: boolean; urgent: boolean };

export function composeBuilder(b: Builder): Built {
  if (!b.starter) return { text: { en: "", fil: "" }, complete: false, urgent: false };
  if (b.starter === "feel" && b.sensation) {
    const text = bodyMessage({ sensation: b.sensation, regions: b.location ? [b.location] : [] });
    return { text, complete: true, urgent: false };
  }
  const item = b.item ? itemsFor(b.starter).find((i) => i.id === b.item) : undefined;
  if (item) return { text: item.text, complete: true, urgent: !!item.urgent };
  const label = STARTERS.find((s) => s.id === b.starter)!.label;
  return { text: both((l) => `${label[l]} …`), complete: false, urgent: false };
}

/** Remove the most recent choice. */
export function undoBuilder(b: Builder): Builder {
  if (b.location) return { ...b, location: undefined };
  if (b.sensation || b.item) return { starter: b.starter };
  return {};
}
