<p align="center"><img src="evidence/v2/brand-system.png" width="560" alt="Kinig logo system: the wordmark kinig with a sage dot and an ochre dot over the two i letters, the open-ear symbol, the lockup, and dark and monochrome variants"></p>

<h1 align="center">Kinig</h1>
<p align="center"><em>Care begins with listening.</em></p>

Kinig is a bedside communication companion for adults in hospital who are awake but cannot speak, for example because of a breathing tube, a tracheostomy, recent surgery, or some neurological conditions. It is built first for Philippine wards. The patient expresses a need; the caregiver checks what they understood; the patient confirms or corrects it. Curated messages show in Filipino and English together. It runs in any modern browser, works offline after the first visit, needs no account, and stores nothing about the patient.

Kinig is an assistive communication aid. It is **not** a nurse-call or alert system, not diagnostic, and **has not been tested with patients or clinicians**.

![A Filipino patient message with its English line; the caregiver typed what they understood ("right shoulder") and the patient is asked to confirm or correct it](evidence/v2/screenshots/03-loop-clarified.png)

## The problem

Awake patients with artificial airways often cannot report pain, thirst or fear. Communication depends on staff skills, the methods available and the ward environment. Systematic reviews rate the evidence for communication aids as very low to low certainty ([Cochrane CD013379](https://www.cochrane.org/evidence/CD013379_strategies-help-adults-breathing-tube-communicate); [Alodan et al., 2025](https://pubmed.ncbi.nlm.nih.gov/38866691/); [Dithole et al., 2016](https://pubmed.ncbi.nlm.nih.gov/26860230/)). These sources support the problem and the category. **None evaluates Kinig.** Full review: the `/research` page in the app, [docs/RESEARCH.md](docs/RESEARCH.md), and the feature-by-feature [docs/EVIDENCE_MATRIX.md](docs/EVIDENCE_MATRIX.md).

## Where Kinig fits

VidaTalk, Communicare ICU, SCCM Patient Communicator, Cboard and printed boards already exist. Several are free, more mature and better studied, and they already offer Tagalog, translation, web access, offline use or scanning. Kinig claims no exclusive capability. Its hypothesis is that one combined workflow suits a defined Philippine ward: fast bedside access, check-and-correct, adaptable modes, curated Filipino, and nothing to install. See [docs/COMPETITIVE_ANALYSIS.md](docs/COMPETITIVE_ANALYSIS.md).

## What it does

| | |
|---|---|
| **Express** | Quick answers (Yes, No, Not sure, Wait) are always visible. Eight topics with original figurative pictograms. A sentence builder. An alphabet. |
| **Body** | A continuous front and back figure in the **patient's own** left and right (regression-tested for every region). Three steps: *Where → What it feels like (optional, including "Not sure" and "Something else") → Show my message*. Whole/Upper/Lower zoom, a grouped list, and named chips with remove and Undo. A 0–10 number is optional. |
| **Kinig Loop** | *Check understanding*: the caregiver can type what they understood. The patient answers Yes, No, Not sure, Please repeat, Let me clarify, or Wait. Clarifications are added; the original is never rewritten. No timers. |
| **Bilingual bridge** | Curated text in Filipino and English at once. Typed text is never machine-translated. |
| **Conversation** | The caregiver asks (and can read aloud); the patient answers, then confirms or corrects. |
| **Modes** | Full board, Simple (3×2, including Wait), Yes/No (4), plus Large display, Scanning, Confirm each choice and Read aloud. Chosen with the patient. |
| **Passport** | A session-only "How I communicate" card, printable after a privacy reminder. |
| **Speech** | One playback engine: Kinig's exact recording of a curated phrase if one exists, then an on-device voice, otherwise the text alone with a clear notice. Stop/replay; never overlaps; never autoplays. **Filipino recordings: 0 of 157 so far** (blocked on licensed recordings or TTS credentials; see [VOICE_ARCHITECTURE.md](docs/VOICE_ARCHITECTURE.md)). |
| **Privacy** | Messages, checks and the passport live in memory only. **Clear session** wipes them. Speech uses on-device voices only unless online voices are explicitly allowed, because online voices send text to a provider. |
| **Fallbacks** | Offline after the first visit. Printable bilingual board at `/print`. |

<p>
<img src="evidence/v2/screenshots/14-body-front-left-shoulder.png" width="24%" alt="Front view with the patient's left shoulder highlighted on the viewer's right">
<img src="evidence/v2/screenshots/15-body-back-left-shoulder.png" width="24%" alt="Back view with the patient's left shoulder highlighted on the viewer's left">
<img src="evidence/v2/screenshots/11-board-390.png" width="22%" alt="Communication board on a phone with figurative pictograms">
<img src="evidence/v2/screenshots/18-simple-board.png" width="27%" alt="Simple board: Yes, No, Wait, pain, thirst, assistance in a 3 by 2 grid">
</p>

V1.1 → V2 comparison (real screenshots): [evidence/v2/contact-v1.1-vs-v2.png](evidence/v2/contact-v1.1-vs-v2.png). Change record: [docs/V2_SPEC.md](docs/V2_SPEC.md).

## How an exchange travels

```
patient ─ touch / keyboard / single switch / typing ─► message on screen (stays until cleared)
                                                         ├─ Speak (on-device voice; FIL or EN)
                                                         ├─ Show large / turn around
                                                         └─ Check understanding (optional)
caregiver says back (optionally types) what they understood ─► "Is that right?"
patient ─► Yes ─────────────► Understanding confirmed (not consent, not care given, not a finding)
        ─► No / Not sure / Let me clarify ─► patient adds words ─► caregiver checks again
        ─► Please repeat ──► caregiver says it again
        ─► Wait ───────────► nothing assumed until "I'm ready"
```

## Architecture

```
Next.js (static pages)  ──  no API routes, no database, no third-party requests
 ├─ /            landing: opening animation, isolated live demos
 ├─ /app         the bedside app
 ├─ /research    review, evidence matrix, references (src/lib/research.ts)
 ├─ /print       printable bilingual board
 ├─ lib/compose.ts · lib/loop.ts · lib/content.ts   deterministic, unit-tested
 ├─ memory only  messages, Loop, answers, passport   (wiped by Clear session)
 ├─ localStorage display preferences only
 └─ public/sw.js versioned app-shell cache (production only)
```

More: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Run it

Requires Node 20+.

```bash
npm install
npm run dev          # http://localhost:3201 (service worker disabled)
npm run build
npm run start        # http://localhost:3200 (production, offline-capable)
```

Checks:

```bash
npm run typecheck && npm run lint && npm test
npx playwright install chromium   # once
npm run test:e2e                  # one worker; desktop + Pixel 7 emulation
node scripts/benchmark.mjs        # automated tap counts → evidence/v2/benchmarks.json
node scripts/evidence.mjs         # screenshots + walkthrough video → evidence/v2/
node scripts/voice-pack.mjs       # rebuild public/voice/manifest.json from content.ts
LABEL=x node scripts/perf.mjs     # landing performance probe in real Edge → evidence/v2.1/
```

No environment variables or API keys are needed. `NEXT_PUBLIC_SITE_URL` (optional) sets absolute social-preview URLs.

## Evidence and verification

`evidence/v2/` holds the screenshots, opening-animation frames, the walkthrough video, test output, benchmarks and pictogram sheets. `evidence/v1.1/` holds the baseline. `evidence/v2.1/` holds performance JSON and before/after recordings, the Filipino speech demo in real Edge (`voice/`) and test output. Latest automated run: 38/38 unit tests and 161 browser tests passed (13 single-viewport skips). Everything not verified is listed in [docs/VALIDATION.md](docs/VALIDATION.md).

## Known limitations

- **Not clinically validated.** No patient, nurse or clinician testing.
- **Pictograms are original and untested** for comprehension. A protocol is proposed.
- **No Filipino audio yet.** On the development laptop, Chrome has no Filipino voice and Edge offers only online ones (off by default). The bundled voice pack's architecture is ready; the recordings are not.
- **Landing motion on slower phones:** on a 4× CPU-throttled profile, scrolling right after the opening drops more frames than with motion off ([MOTION_AND_PERFORMANCE.md](docs/MOTION_AND_PERFORMANCE.md)).
- **Filipino wording is a draft.** It needs native-speaker and clinical review. Only English and Filipino are supported.
- **Only Chromium** (desktop and Pixel 7 emulation) has been tested. No Safari, Firefox, real devices, physical switches, manual screen-reader passes or manual keyboard audit.
- Zoom helps small body regions only about 1.2× on phones. The list view is the dependable path there.
- V2 adds one caregiver tap to change mode or clear the session.
- There is no LICENSE file yet (see [docs/ASSET_PROVENANCE.md](docs/ASSET_PROVENANCE.md)).

## Documents

[Research](docs/RESEARCH.md) · [Evidence matrix](docs/EVIDENCE_MATRIX.md) · [Competitive analysis](docs/COMPETITIVE_ANALYSIS.md) · [Product & business](docs/PRODUCT.md) · [V2 spec](docs/V2_SPEC.md) · [Brand](docs/BRAND.md) · [Asset provenance](docs/ASSET_PROVENANCE.md) · [Critical review](docs/CRITICAL_PRODUCT_REVIEW.md) · [Benchmarks](docs/BENCHMARKS.md) · [Architecture](docs/ARCHITECTURE.md) · [Safety](docs/SAFETY.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Validation](docs/VALIDATION.md) · [Voice architecture](docs/VOICE_ARCHITECTURE.md) · [Motion & performance](docs/MOTION_AND_PERFORMANCE.md) · [Pitch & demo](docs/DEMO.md) · [Judge Q&A](docs/JUDGE_QA.md)
