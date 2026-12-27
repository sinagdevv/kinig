# Kinig: Safety boundaries

Kinig is an **assistive communication aid**. It is not a medical device, a diagnostic or decision-support system, a monitoring system, or an emergency or nurse-call system. It has not been clinically evaluated.

## What Kinig never does

| Never | How this is enforced |
|---|---|
| Notify anyone, or claim it has | There is no network code. The phrase "Please call the nurse" is a message shown on screen. No text anywhere says a nurse was notified. A browser test checks the page text for this. |
| Diagnose, grade severity, or assign urgency | Body summaries are built only from the patient's selections. A unit test runs every region × sensation × intensity combination and fails if words such as *severe, mild, urgent, emergency, possible, likely, critical* or *diagnos…* appear. |
| Recommend treatment, medication or procedures | Phrases express needs and questions ("I am thirsty", "Am I allowed to drink?"), never instructions to give fluids, food or drugs. A unit test checks the thirst phrases. |
| Invent or embellish what the patient said | No language model. Sentences come from fixed rules (`compose.ts`). Typed text is shown exactly as entered. |
| Interpret silence or a gesture as consent | Conversation answers need an explicit tap, then an explicit "Yes, that's right". Nothing is ever inferred from a timeout. |
| Treat a confirmed Loop as care given, consent or a finding | The Loop says: "This means the caregiver understood the message. It does not mean care was given, consent was given, or a clinical finding." Browser-tested. |
| Advance the Loop without the patient | No timers. "Wait" stays until the patient taps "I'm ready". Browser tests wait several seconds and check that nothing changes. |
| Rewrite the patient during clarification | Clarifications are appended beside the original and labelled "Added". The original text never changes (unit- and browser-tested). |
| Machine-translate free text | The bilingual bridge only uses curated phrase pairs. Typed text is shown as written and marked "No verified translation" (tested). |
| Assign a communication mode from a diagnosis | Modes are chosen in one screen meant to be shown to the patient. Nothing in Kinig knows a diagnosis. |
| Label confirmed answers as findings | The log says "Confirmed by the patient", with the note "It is not a clinical finding." |
| Auto-dismiss a message | Messages stay until the patient or caregiver clears them. |
| Pretend audio played | Speech status comes from real `start` and `end` events. A missing voice is reported. |

## V2 additions

| Boundary | How it is enforced |
|---|---|
| Patient text never sent to an online voice without a decision | `pickVoice` uses on-device voices only. If only online voices exist, Kinig shows "Only an online voice is available… off for privacy" and speaks nothing. *Allow online voices* is an explicit, off-by-default setting (unit- and browser-tested). |
| Landing demos never mix with real communication | Demos run in isolated providers: no preference reads or writes, no `<html>` changes. Browser-tested by using a demo and then opening `/app`. |
| The caregiver's interpretation never replaces the patient's words | The Loop's optional "Caregiver understood" text is shown separately ("“…” Is that right?") and is never written into the message (tested). |
| Pain number never gates communication or implies urgency | The number is hidden behind an optional control, labelled patient-reported, and never needed (tested). |
| Body map is not diagnostic | No organs, no severity colours. The caption on every view says it shows what the patient selected and is not an assessment. |
| Printed passports handled as patient information | Print needs a second tap, after a reminder to store and dispose of copies securely. |

## V2.1 additions (speech)

| Boundary | How it is enforced |
|---|---|
| No audio that does not match the screen | Bundled recordings play only when their manifest text is identical to the displayed text (unit- and browser-tested). Stale recordings are marked `missing` when phrases change. |
| No stitching of unrelated clips | Multi-part messages use recordings only if every part has one. Otherwise the device voice reads the whole message, or nothing is spoken. |
| No overlapping or unexpected speech | One playback controller. Stop/Clear/Clear session cancel playback. Nothing autoplays unless the caregiver turned on Read aloud (tested). |
| No silent English-for-Filipino substitution | Without a Filipino voice or recording, Kinig says so and speaks nothing (tested with real voice lists and stubs). |
| Patient text never sent to a speech provider by default | Online voices are off by default. The voice-pack generator sends only the predefined phrase list, at development time. |
| No false claims about audio | The manifest reports 0 / 157 recordings. Settings show the real count and the device voice that would be used. |

## Statements that may need attention right away

"It is hard to breathe" and "I feel short of breath" are marked `urgent`. When shown, the message panel adds: *"Show this to staff now. Kinig does not alert anyone. Use the nurse call button."* This adds no step for the patient and no delay, and it does not imply urgency scoring.

## Where limitations are shown

- **Settings → For caregivers:** what Kinig is not, and the privacy statement.
- **Body tab:** "Shows only what the patient selected. It is not an assessment."
- **Conversation log:** confirmation is not a clinical finding.
- **Printable board:** "This board does not replace the nurse call."
- **Landing page:** the "What Kinig is not" section.

The patient never has to get past a disclaimer to communicate.

## Privacy (Philippine Data Privacy Act context)

- No names, hospital numbers, records, audio, images or biometrics are collected.
- **Two kinds of data, kept apart:**
  - *Generic display preferences* (language, text size, contrast, board mode, adaptations, layout) are stored in `localStorage` so the screen stays usable. They describe the interface, not the person.
  - *Patient-specific information* (messages, Loop state, body selections, conversation answers, communication passport) is held only in page memory. It is wiped by **Clear session** or by closing the page. It is never written to storage, never sent, and never transferred to another device. A browser test checks that typed passport notes never appear in `localStorage` or `sessionStorage`.
- The passport's printable card is printed locally by the browser. Kinig does not send it anywhere.
- No analytics, telemetry, external fonts, CDNs or AI services. Response headers set `Referrer-Policy: no-referrer` and deny camera, microphone and geolocation.
- The service worker caches only the app shell. A browser test checks that no request leaves the origin or carries typed text, and that the cache holds none of the patient's words.
- **Kinig makes no claim of regulatory compliance.** A hospital deployment would need its own privacy impact assessment and review by its Data Protection Officer under RA 10173.

## Known risks and mitigations

| Risk | Mitigation now | Still needed |
|---|---|---|
| Wrong tap shows an unintended message | Message stays visible and can be cleared. Assisted selection adds a confirm step. Conversation answers are confirmed by the patient. | Usability testing with patients whose motor control is limited |
| Filipino wording is unclear or wrong | Curated text; English always available | Native-speaker and clinical review |
| A caregiver treats Kinig as an alert system | Repeated plain statements; no "notified" wording | Training material for staff during a pilot |
| Shared tablet keeps the previous patient's message | Clear session; nothing persists after the page closes | Ward procedure: clear between patients; device hygiene |
| Small body regions on small phones | List alternative with full-width buttons | Testing on actual bedside devices |
