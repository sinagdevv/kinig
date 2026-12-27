// Device voice selection. Pure helpers; playback lives in voice.ts.
// Kinig never falls back to reading Filipino with an English voice.

import type { Lang } from "./content";

type VoiceLike = { lang: string; name: string; localService?: boolean };

const TAGS: Record<Lang, RegExp> = {
  en: /^en([-_]|$)/i,
  fil: /^(fil|tl)([-_]|$)/i,
};

export const voiceMatches = (voiceLang: string, lang: Lang) => TAGS[lang].test(voiceLang);

/**
 * Best voice for a language. On-device voices only, unless online voices are explicitly allowed:
 * an online voice may send the patient's words to the voice provider.
 */
export function pickVoice<V extends VoiceLike>(voices: V[], lang: Lang, allowOnline = false): V | undefined {
  const matches = voices.filter((v) => voiceMatches(v.lang, lang));
  return matches.find((v) => v.localService) ?? (allowOnline ? matches[0] : undefined);
}

/** True when the only voices for a language are online ones. */
export const onlyOnline = (voices: VoiceLike[], lang: Lang) => {
  const m = voices.filter((v) => voiceMatches(v.lang, lang));
  return m.length > 0 && !m.some((v) => v.localService);
};
