# Kinig: Voice architecture

## 1. Why Filipino speech was unavailable (root cause, investigated 2026-12-27)

The investigation used the real Microsoft Edge 159 and Google Chrome 159 on the development laptop (Windows 11), driven by Playwright in headed mode, reading `speechSynthesis.getVoices()` on `http://localhost:3200/app`.

| Observation | Edge 159 | Chrome 159 |
|---|---|---|
| First `getVoices()` call | `0` voices | `0` voices |
| Voices arrive via `voiceschanged` | after ~10–60 ms | after ~12–90 ms |
| On-device (Windows) voices | 3, all `en-US` (David, Mark, Zira), `localService=true` | same 3 |
| Online voices (shown only when the browser's speech components are enabled, as in a normal profile) | 300+ in total, including **`fil-PH` Microsoft Blessica Online (Natural)** and **`fil-PH` Microsoft Angelo Online (Natural)**, both `localService=false` | Google voices; **no Filipino** |
| Filipino voice usable by V2 | **No.** It exists but is online, and V2 refuses online voices by default for privacy. | **No.** No Filipino voice exists at all. |

**Root causes**
1. **Genuinely unavailable (Chrome, and any browser using only Windows voices):** Windows on this machine has no on-device Filipino voice. Chrome's online voices do not include Filipino.
2. **Blocked by design (Edge):** Edge offers Filipino only as online "Natural" voices. Using one sends the text to Microsoft's online speech service (MDN: `localService=false` means "a remote speech synthesizer service"). V2's privacy default correctly refused it and showed "Only an online voice is available".
3. **A real timing defect, fixed in V2.1:** voices arrive late and **in batches**: on-device voices first, online voices later. The V2 code returned as soon as *any* voice existed, so even with online voices allowed it could miss the later Filipino batch. `waitForVoices()` now keeps listening to `voiceschanged` (up to 2 s) until a voice for the requested language appears.

Setting `utterance.lang = "fil-PH"` does **not** create a Filipino voice. Without a matching voice, browsers fall back to a default (here English) voice, which would mispronounce Filipino. Kinig never does that.

## 2. Playback order (`src/lib/voice.ts`)

```
Speak ─► (1) Kinig recording of the EXACT curated text?  ── yes ─► play the bundled audio file(s)
            │ no / file missing / failed to play
            ▼
         (2) on-device voice for the language?           ── yes ─► speechSynthesis
            │ no            (online voice only if the caregiver turned on "Allow online voices")
            ▼
         (3) nothing is spoken; the large text stays; a clear notice says why
```

- **One controller:** every call first stops any audio or speech in progress, so speech never overlaps. A generation counter ignores late events from stopped playback.
- **Stop** replaces Speak while speaking. **Replay** is "Speak again". **Clear** and **Clear session** stop playback.
- **No autoplay:** nothing plays unless someone taps Speak, a sample, or turned on *Read aloud* themselves.
- **Exact match only:** a recording plays only if its manifest text is identical to the text on screen (looked up by canonical phrase id, re-checked by text). If a message has clarifications, recordings are used only if every part has one; clips are never mixed with device speech or with clips of different meaning.
- **Custom typed text** never goes to any provider. It uses an on-device voice or nothing (online voices only by explicit setting).

## 3. Voice pack

| Item | Location |
|---|---|
| Manifest | `public/voice/manifest.json` (id, lang, exact text, `src`, `status`, provenance, review, priority) |
| Audio | `public/voice/fil/<canonical-id>.mp3` (URL contains only the phrase id, never patient text) |
| Builder / generator | `scripts/voice-pack.mjs` (rebuilds the manifest from `src/lib/content.ts`; optional `--azure`) |

**Coverage defined:** 157 curated Filipino phrases: quick answers, all board phrases, sentence-builder items, caregiver questions, and *pain* / *discomfort* for every body region (single place, no number). The 15 priority phrases from the brief are flagged. They map to existing canonical ids, with these differences recorded honestly:

| Brief wording | Kinig's existing phrase (what the app shows) |
|---|---|
| Sandali lang. | `wait` = "Sandali lang. Hindi pa ako tapos." |
| Masakit. | `pain.hurt` = "May masakit sa akin." (no message in Kinig is the bare word "Masakit.") |
| Gusto kong magpalit ng posisyon. | `position.change` = "Pakitulungan akong magpalit ng posisyon." |
| Pagod ako. | `build.feel.tired` = "Pagod ako." (board `rest.tired` = "Pagod na ako.") |
| Pakisabi ulit. | `q.explain` = "Pakipaliwanag ulit." (closest existing message) |
| May tanong ako. | **new** phrase `q.ask` added to the Questions topic |
| Masakit ang kaliwang/kanang balikat ko. | `body.pain.left-shoulder`, `body.pain.right-shoulder` (exact output of the body map) |

**Status now: 0 of 157 phrases have audio.** No audio was generated or recorded. See section 5.

Statuses: `missing` (no file, never played), `needs-review` (a file exists, playable, flagged in settings as not yet reviewed by a native speaker), `ready` (reviewed). If a phrase's text changes, its old recording is marked `missing` on the next manifest build, so stale audio is never played.

## 4. Offline

The service worker precaches `/voice/manifest.json` and every recording it lists, versioned with the build cache, and serves `/voice/*` cache-first. Offline bundled playback is **not yet verified** because no production recordings exist. The browser test that would prove it needs at least one real asset. Device-voice speech offline depends on the OS voice and is not guaranteed.

## 5. Sourcing: the blocker

| Option | Status |
|---|---|
| A. Consenting native Filipino speaker, with a signed release permitting redistribution | **Not available.** No recordings or release were provided. |
| B. Licensed TTS at development time (Azure AI Speech) | The architecture is ready: `AZURE_SPEECH_KEY=… AZURE_SPEECH_REGION=… node scripts/voice-pack.mjs --azure` sends **only the 157 predefined phrases** and writes `needs-review` files. **Not run: no credentials were provided.** Microsoft's language-support page (updated 17 Dec 2026) lists `fil-PH-BlessicaNeural`. **Azure's terms on redistributing generated audio inside an app have not been reviewed**; that review must happen before any generated file is shipped. |
| Rejected | Capturing Edge's online "Read aloud" voices, scraping audio, unofficial endpoints, or cloning any identifiable voice. |

Generated speech must be labelled as synthetic (the manifest's `voice.source` says so) and never presented as a human recording.

## 6. Settings (Caregiver → Accessibility settings → Voice)

Language · Playback (*Kinig recordings when available* / *Device voice only*) · *Allow online voices* (off by default, with an explanation) · Speech speed · **Availability**: recordings available for this language (e.g. "0 / 157") and the device voice that would be used ("None for this language on this device", "Only online voices exist (off for privacy)", or a voice name) · **Play sample** ("Oo." / "Yes.").

## 7. Pronunciation review list

Every one of the 157 phrases is `pending native-speaker and clinical review`. Priority review: the 15 flagged phrases, all left/right body phrases (*kaliwa/kanan*), and emotional phrases (*Natatakot ako*, *Nababalisa ako*). Review criteria: natural pronunciation, correct meaning, pace, intelligibility, left/right accuracy, respectful clinical wording, and an exact match with the text on screen.

## 8. What was actually heard

**Nothing was listened to by a person during this work.** The development environment could not confirm audible output. All playback verification is through browser events, using stubbed voices and a generated silent test WAV, which shows logic but not intelligibility. On this machine, Filipino device speech is unavailable in Chrome and online-only in Edge, as described above.
