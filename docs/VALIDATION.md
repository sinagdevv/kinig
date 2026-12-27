# Kinig: Validation

Two separate things are covered here:

1. **Software verification**: does the MVP do what it says? (Done, results below.)
2. **Product validation**: does it help real patients communicate? (**Not done.** A plan is below.)

No outcome below is a clinical or usability result.

---

## 1. Software verification

### V2.2 run: UI/UX fixes (2026-12-28, Asia/Manila early morning)

Raw output: `evidence/v2.2/test-results/`. Before/after screenshots: `evidence/v2.2/before/` (captured from https://kinig.vercel.app before the fixes) and `evidence/v2.2/after/` (local production build). Same environment, one Playwright worker.

| Check | Result |
|---|---|
| TypeScript, lint, production build | Pass |
| Unit tests | **38 / 38** |
| Browser tests (desktop Chrome + Pixel 7 emulation) | **171 passed, 0 failed, 15 skipped** (viewport-specific tests skipped under the other project) |

**Confirmed bugs fixed, each with a regression test:**
- *Kinig Loop:* pressing the board's ordinary Yes during "Check understanding" replaced "I am thirsty." with "Yes." and closed the check. Now the board and tabs are set aside while the patient answers, so only the check's answers exist; **Cancel check** keeps the message; **Let me clarify** brings the board back and adds to the message without replacing it. Focus moves to the question when a check opens and back to the main message action when it closes.
- *Body map:* the panel kept saying "Draft, not shown yet" after the message was shown. It now says "Shown above" when the on-screen message matches the selection (also in the sentence builder).
- *Speech:* availability is detected per language before Speak is offered. With no usable voice the primary button becomes **Show large** and a note says there is no Filipino (or English) voice on this device. Recording counts are reported as they are (0 / 157).
- *Privacy wording:* "Nothing a patient says leaves the device" replaced. The landing page, in-app privacy text and docs now say Kinig stores and sends nothing by default, and that optional online voices (off by default) send the spoken text to the voice provider.
- *Layout:* 4–28 px horizontal overflow at 320–412 px with large text (quick row, long Filipino tile words) fixed; Filipino at 150 % text with high contrast on a phone added to the layout tests.

**Automated keyboard and focus checks (not a manual pass):** Tab order from the top reaches message, language, Caregiver, tabs, Yes/No/Not sure/Wait, then the board; focus returns to the Caregiver button when its panel closes and to Speak/Show large when a check ends. No manual keyboard-only session, screen reader, Safari, real device or physical switch test was performed.

**Body map fit (measured):** the whole figure is on screen without scrolling at 1180×820, 820×1180, Pixel 7 and 1440×900.

Automated axe scans still pass; this does not establish WCAG conformance.

### V2.1 run (2026-12-27, Asia/Manila night)

Raw output: `evidence/v2.1/test-results/`. Same environment as V2 (one Playwright worker, production build).

| Check | Result |
|---|---|
| TypeScript, lint, production build | Pass |
| Unit tests | **38 / 38** (adds recording selection, exact-text matching, coverage counting, manifest-vs-app text consistency for all body pain phrases) |
| Browser tests (desktop Chrome + Pixel 7 emulation) | **161 passed, 0 failed, 13 skipped** (single-viewport tests skipped under the mobile project) |

**New V2.1 coverage (automated, stubbed voices):** late voice initialisation; voices arriving in two batches; online-only Filipino refused by default and used only when allowed; no Filipino voice at all (no English substitution); bundled recording preferred over the device voice; text-mismatched recording never played; missing or broken recording falls back; the shipped manifest claims no missing files; Stop, replay and no overlapping speech; Clear session cancels speech; voice settings show honest availability and a sample; landing scroll not hijacked; anchors, reveals and the sticky Open Kinig; reduced motion; no landing motion in `/app`.

**Fixed during V2.1:** speech hung on "Preparing voice…" when a `speechSynthesis` implementation lacked `removeEventListener` (now tolerated); 2 px overflow at 320 px from the pictogram row; whole-section reveals caused scroll jank (narrowed to headers, measured); a global smooth `scroll-behavior` was replaced by anchor-only smooth scrolling.

**Real-browser checks (automated, not human):** real Edge 159 and Chrome 159 voice lists inspected (see VOICE_ARCHITECTURE.md). In real Edge with online voices allowed, a Filipino utterance completed (`onend` fired) with Microsoft Blessica Online. **Nobody listened, so audibility and intelligibility are unverified.** Performance was measured in real Edge (see MOTION_AND_PERFORMANCE.md).

**Not verified in V2.1:** offline playback of bundled recordings (no recordings exist), audible Filipino speech, pronunciation, real phones and tablets, Safari, Firefox.

### V2 run (2026-12-27, Asia/Manila evening)

Raw output: `evidence/v2/test-results/`. Environment: Windows 11, Node 24.13.1, Next.js 16.5.3, Playwright 1.66.1 (Chromium headless shell 161), **one worker**, production build on port 3200.

| Check | Result |
|---|---|
| TypeScript, lint | Pass |
| Unit tests | **31 / 31** (composition incl. new sensations, Loop, prefs, language consistency, region sides, on-device-only voice selection) |
| Production build | Pass (one cosmetic font-fallback warning) |
| Browser tests (desktop Chrome 1280×860 + Pixel 7 emulation) | **132 passed, 0 failed, 12 skipped** (single-viewport tests skipped under the mobile project) |
| Automated benchmark | 10 / 10 tasks completed (BENCHMARKS.md) |

**New V2 regression coverage (automated):** the opening animation (auto-play, Escape, Skip button, once per session, never with reduced motion, never on `/app` or `/print`); demo isolation from the real app; every paired body region's patient-relative side in front and back views; the three-tap body flow and location-only messages; zoom and chip removal and Undo for small regions; the optional number; the balanced Simple grid including Wait; Yes/No with Wait; message actions only when relevant, with Speak dominant; the displayed message surviving tab changes beside a labelled draft; conversation answer correction; the caregiver-understood field kept separate; the passport print reminder; online-only voices refused by default; `/research` navigation and citation anchors (18 matrix rows); the print layout; overflow at 320–1920 px including `/research` and open dialogs at 150% text; tablet landscape and portrait; axe scans on the landing page (during and after the opening), `/research`, `/print` and every app screen.

**Failures found during V2 and fixed before the final run:**
- axe found low contrast on the body-feeling controls. A V2 "dimmed until a place is chosen" effect caused it, and it was removed.
- axe found a label/content mismatch on the logo link. Fixed.
- A hydration warning came from the pre-paint opening flag. Fixed with `suppressHydrationWarning` on `<html>`.
- On phones, zoom enlarges small regions by only about 1.2×. The test threshold was set to the measured reality (> 1.15×) and documented.
- Older tests used renamed labels. They were updated without weakening assertions.

**Keyboard:** covered by automated Playwright tests only (tab arrow keys, Enter on board items, Space/Enter on body regions, Escape for the opening, scanning keys). **No manual keyboard pass has been performed.**

**Browser zoom:** 200% zoom at a 1280 px window equals a 640 px CSS viewport, and 150% equals about 853 px. Both fall inside the automated 320–1920 px overflow checks. Text scaling to 150% is tested separately. Real browser zoom on physical devices was not tested.

### Earlier runs (V1.1)


Environment: Windows 11, Node 24.13, Next.js 16.5.3, Playwright 1.66.1 (Chromium headless shell 161), one worker. Production build served by `next start` on port 3200. v1.1 run on 2026-12-27 (Asia/Manila evening). Raw output: `evidence/test-results/`.

| Check | Command | Result |
|---|---|---|
| TypeScript | `npm run typecheck` | Pass |
| Lint | `npm run lint` | Pass (0 problems) |
| Production build | `npm run build` | Pass. One build warning: Next could not generate fallback-font metrics for Atkinson Hyperlegible Next (cosmetic only). |
| Unit tests | `npm test` | 30 / 30 pass (composition, Loop state machine, preferences, language consistency, region sides) |
| Browser tests | `npm run test:e2e` | 88 pass, 0 fail, 10 skipped |
| Automated benchmark | `node scripts/benchmark.mjs` | 9 / 9 tasks completed (see BENCHMARKS.md) |

The 10 skipped tests are intentional: the six width checks, three tablet checks and the offline test set their own viewport, so they run once, under the desktop project, and are skipped under the mobile project.

Failures during v1.1 development, all fixed before the final run:
- test selectors broke because new buttons ("Speak in Filipino") share words with older ones. The selectors were made exact; no assertion was weakened;
- in the Yes/No mode tiles, a CSS specificity clash dropped the yes/no colours (found by screenshot review);
- the sticky message panel became too tall while a Loop was open. It is now non-sticky during a check;
- the live preview on the landing page squeezed the message text. The message panel now stacks below 1024 px.

Earlier runs did fail before fixes. These failures were real and are now fixed:
- horizontal overflow at 320–390 px with 150% text (header tools, tab labels, conversation form);
- a duplicated accessible name on the typing keys;
- speech errors thrown by the browser were swallowed silently. They now report "Speech did not play."

### What the browser tests cover (desktop Chrome 1280×860 and Pixel 7 emulation)

| Area | Verified behaviour |
|---|---|
| Board | Phrase stays visible after waiting; Show large; Clear; quick answers in one tap; simplified board has 6 tiles ≥ 88 px. |
| Safety wording | The breathing-difficulty phrase shows the nurse-call reminder. The page never says a nurse was notified. A confirmed answer is labelled "not a clinical finding". The word "verified" never appears. |
| Builder | "I feel pain in my left upper arm." composed exactly; Undo removes only the location. |
| Typing | Text kept exactly, unchanged by a language switch. |
| Assisted selection | Nothing is shown until the patient confirms. |
| Body | Front view: patient's left hand drawn right of centre; back view: left of centre. Summary text exact. List view works by keyboard. |
| Conversation | Patient confirmation required; custom question; "Something else" opens the board with a message. |
| Filipino | Interface, current message and `<html lang>` switch; the choice persists after reload. |
| Speech fallback | Stubbed engine: "Spoken aloud." only after the end event. With no Filipino voice: message shown, nothing spoken. No `speechSynthesis`: fallback message. |
| Single switch | Highlight reaches "Yes"; Space selects; Esc pauses; Space resumes; Stop clears the highlight. |
| Shared device | Clear session wipes the message and body selection and keeps the language. `localStorage` holds no message text. Scenario C is temporary and Reset restores the saved preferences. |
| Privacy | During a full flow, every request is a same-origin GET and none contains typed text. |
| Keyboard | Arrow keys move between tabs; Enter opens a topic and selects a phrase. |
| Landing | Try Kinig opens a usable board; the live preview is the real board. |
| Accessibility (axe-core, WCAG 2.0/2.1/2.2 A and AA tags) | 0 violations on the landing page, printable board, Communicate, Builder, Body, Conversation, Settings dialog and high-contrast mode. |
| Overflow | No horizontal scroll at 320, 360, 390, 768, 1024 and 1440 px on landing, print, and the app at 150% text (board, builder, typing, body, conversation, settings). |
| Touch targets | Tiles, quick answers, tabs and phrases are ≥ 64 px. |
| Offline | After the first visit the service worker controls the page with one `kinig-<build>` cache. When offline, `/app` reloads, the board and body map work, and `/print` loads. The cache holds no patient words. |

### v1.1 additions covered by browser tests

| Area | Verified behaviour |
|---|---|
| Kinig Loop | Basic messages show with no Loop. Acknowledgment is separate from understanding. Only Yes confirms. No / Not sure / Let me clarify lead to clarification. Clarifications are appended and the original is unchanged. Wait and silence (3 s idle) never change state. Please repeat is noted. A new message closes an open check. The confirmed state states its limits. |
| Bilingual bridge | Filipino patient line "Masakit ang kaliwang balikat ko." with English line "I feel pain in my left shoulder." Clarifications are bridged too. Typed text is untranslated and labelled. The bridge can be turned off. Caregiver questions are bilingual. |
| Modes | Patient chooses Yes/No + Large display (tiles ≥ 150 px) and back to the full board. Scanning is enabled from the Mode screen and selects on the board. Scenario C is temporary. The v1.0 `simple` preference is still honoured. |
| Passport | Methods, needs and notes appear on the card, bilingually. Full-screen card view. Notes never reach `localStorage` or `sessionStorage`. Clear session empties it. |
| Left/right consistency | Back view → front view → list → sentence → caregiver summary → Filipino bridge all say *left shoulder* / *kaliwang balikat*. |
| Layout | No horizontal overflow at 320–1440 px including the open Loop, Mode and Passport dialogs at 150% text. Tablet landscape 1024×768 and 1194×834 and portrait 768×1024 in Filipino with Large display. The message stays in the upper half. |

### Manual inspection

Screenshots at 1280 and 1440 px desktop, 390 px and Pixel 7 were reviewed during development (`docs/screenshots/`). Problems found this way and fixed: a closed dialog was rendering over the page; the message panel was too tall; on phones, the sticky message panel hid content. It is now sticky only on screens at least 768 px wide and 704 px tall, and on phones it scrolls into view when a message is chosen.

### Not verified (honest gaps)

| Item | Status |
|---|---|
| Real speech output | **Not verified automatically.** Tests stub `speechSynthesis` to check status reporting. Audible playback was not checked on a real device. Offline speech is untested. |
| Filipino voice availability | Not surveyed. Many devices are expected to have none, and Kinig reports that. |
| Safari / iOS, Firefox | **Not tested.** Only Chromium (desktop, plus Pixel 7 emulation) was run. WebKit was not installed in this environment. |
| Physical touch devices | Only emulated. No real tablet or phone has been tested. |
| Physical switch hardware | Not tested. Scanning was tested with keyboard Space/Enter only. |
| Manual screen-reader passes (NVDA, VoiceOver, TalkBack) | Not done. Only automated axe-core scans have been run. |
| Printed board / passport card on paper | Print CSS written. Neither has been printed and checked. |
| Competitor measurements | Only Cboard's web app was scripted (2 tasks). VidaTalk, Communicare ICU and SCCM were not accessible. See BENCHMARKS.md. |
| Filipino wording | Not reviewed by native speakers or clinicians. |
| Manual keyboard testing | Not performed. Keyboard behaviour is covered by automated tests only. |
| Pictogram comprehension | Not tested. Protocol proposed in RESEARCH.md. |
| Real speech on devices with on-device vs online voices | Not tested on hardware. The voice-selection logic is unit- and browser-tested with stubs. |
| Recorded demo video | A silent automated walkthrough is in `evidence/recordings/walkthrough-1280x800.webm`. A narrated human recording has not been made. |
| Deployed (Vercel) build | Not deployed: awaiting approval. |

---

## 2. Proposed usability outcomes (not achieved)

These are **proposed evaluation measures**. None has been measured.

| Measure | Definition | How collected |
|---|---|---|
| Time to communicate a need | From task prompt to the caregiver stating the correct message | Observer timing or screen recording |
| Interactions per message | Taps or switch presses until the message is shown | Observer count. The app does not log, by design. |
| Message completion rate | % of scripted tasks completed without help | Observer |
| Incorrect selections | Wrong item, wrong region or wrong side, then corrected or not | Observer |
| Caregiver interpretation agreement | Caregiver's understood message vs. the intended task message (% agreement, Cohen's κ) | Paired task cards |
| Patient-reported ease | Simple ease rating answered with Kinig's own Yes/No/Not sure or a 0–10 picture scale | After each session |
| Accessibility barriers | Reach, target size, fatigue, vision, scan speed, literacy, language | Observer notes and a structured checklist |

Comparison condition: the same tasks with Kinig's printed board, and with usual gestures or lip-reading.

## 3. Supervised pilot plan

**Step 0: content review (no patients).** Filipino-speaking ICU and ward nurses, a speech-language pathologist and native speakers review every phrase, the pictograms and the Filipino text. Record changes in `content.ts` history.

**Step 1: simulation (no patients).** About 10 nurses and 10 adult volunteers do scripted tasks ("say your right lower back hurts, 6 out of 10"; "ask whether you can drink"; "say you are scared") under simulated constraints: non-dominant hand, switch-only (Space bar), largest text, Filipino only.

**Step 2: supervised patient pilot.** Only after:
- research ethics committee approval;
- informed consent procedures suited to people who cannot speak (consent materials tested with the printed board, with a witness and family involvement as the protocol requires);
- clinician confirmation that each participant is awake, oriented and able to make choices;
- privacy review by the hospital's Data Protection Officer (RA 10173). Kinig itself collects nothing, so study data is recorded separately under the protocol;
- infection-control approval for the bedside device;
- an accessibility assessment of each participant's best input method (touch, simplified, assisted or switch).

A small observational study at one partner hospital, with bedside nurses present throughout. Kinig is used alongside, never instead of, the nurse call and usual care. Stop the session if the participant shows fatigue or distress.

**Out of scope for the pilot:** clinical outcomes such as delirium, length of stay or adverse events.

## 4. What would change the product

- If the time to communicate is too long, or selections are often wrong, with the full board: make the simplified board the default and add row-column scanning.
- If left/right errors persist: test a mirrored "as you see yourself" view against the current one.
- If Filipino phrasing confuses people: revise it with reviewers, and consider adding *po*.
