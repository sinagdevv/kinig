# Kinig: Hackathon submission

| | |
|---|---|
| **Project** | Kinig ("listen", from Filipino *makinig*) |
| **Tagline** | Care begins with listening. |
| **Repository** | https://github.com/sinagdevv/kinig (public, MIT License) |
| **Live demo** | https://kinig.vercel.app/ (opens straight to the landing page; **Open Kinig** goes to the board with no login) |
| **Author** | John Ray P. Cacananta |
| **Status** | Working prototype. Not clinically validated. Fictional data only. |

## Form description (≈ 100 words)

> Kinig is a browser-based bedside communication app for hospital patients who are awake but cannot speak, for example after intubation or surgery. Patients express needs with picture phrases, a front-and-back body map in their own left and right, a sentence builder or an alphabet. Every built-in message appears in Filipino and English together. An optional "Kinig Loop" lets the caregiver check what they understood and lets the patient confirm or correct it. Kinig adapts to the patient (simple, yes/no, large display, one-switch scanning), works offline, needs no account and stores no patient data (optional online voices, off by default, would send the spoken text to their provider). It is an MIT-licensed prototype, not yet clinically tested.

## Problem

A breathing tube, a tracheostomy or recent surgery can leave a conscious adult unable to speak. Staff fall back on yes/no questions and guessing. Reviews describe communication with ventilated patients as shaped by staff skills, the methods available and the ward environment, and recommend pairing tools with training [1]. Evidence for communication aids is very low to low certainty [2]. Even when a patient points at a board, nothing confirms that the caregiver understood it.

## Solution

| | Demonstrated in the prototype | Proposed (not built or not tested) |
|---|---|---|
| Express | Two-tap phrases, body map (front/back, patient's left/right), sentence builder, alphabet | — |
| Understand | Curated Filipino–English phrase pairs shown together; Speak is offered only when a voice is detected, otherwise "Show large" with a clear note | Bundled Filipino voice recordings (0/157 exist) |
| Confirm | Optional Kinig Loop: the caregiver checks, the patient confirms or clarifies; the original is never rewritten | Measuring whether it reduces misunderstandings |
| Adapt | Full / Simple / Yes-No, large display, one-switch scanning (Space/Enter), confirm-each-choice | Row-column scanning; physical switch testing |
| Deploy | Browser, no account, no backend, offline after first visit, printable board, session-only data, Clear session | Supervised ward pilot |

## Target users

Conscious adult inpatients who cannot speak but can reliably tap, point, or press one key or switch. Also bedside nurses, clinicians and family. It is not suited to deeply sedated patients, people who need eye-gaze systems, or emergencies (use the nurse call).

## Technology

Next.js 16 (App Router), React 19, TypeScript, plain CSS, Lucide icons, the Web Speech API, a service worker (PWA), Vitest and Playwright with axe-core. There is no backend, database, AI service or API key.

## Judging criteria

**Healthcare impact (40%).** The problem is specific: everyday needs (pain, thirst, position, fear) of patients who cannot speak, and the caregiver's understanding of them. Kinig gives the patient several ways to express a need and gives staff a structured way to confirm it, in both languages. We claim **no proven outcome**. Impact has to be shown in the proposed pilot.

**Creativity and innovation (30%).** Kinig Loop treats communication as a closed loop (express → check → confirm or correct) rather than ending when the patient points. It is combined with bilingual phrase pairs, a body map in the patient's own left and right, and adaptable access. None of these pieces is unprecedented on its own; the combination for a Philippine ward is our contribution.

**Feasibility (30%).** It works today in any modern browser with no install or account. It runs offline after the first visit, and a printable board covers the no-device case. It needs no infrastructure, keeps no patient data, and passes 38 unit and 161 browser tests. A hospital pilot needs only tablets, a URL, a short staff briefing, an ethics approval and a privacy review.

## Competitive differentiation

VidaTalk (paid; 45 languages including Tagalog; registered trial), Cboard (free, open source, offline, scanning), Communicare ICU and SCCM Patient Communicator (free apps), and printed boards are all real and often more mature. Kinig's difference is the combined workflow and its local fit, not any exclusive feature. See [COMPETITIVE_ANALYSIS.md](COMPETITIVE_ANALYSIS.md).

## Verified references (selection)

1. Dithole, K., et al. (2016). *Worldviews on Evidence-Based Nursing, 13*(3), 197–206. https://doi.org/10.1111/wvn.12146
2. Rose, L., et al. (2021). *Cochrane Database of Systematic Reviews*, CD013379. https://doi.org/10.1002/14651858.CD013379.pub2
3. Alodan, H. A., et al. (2025). *Australian Critical Care, 38*(1), 101061. https://doi.org/10.1016/j.aucc.2024.04.006
4. Happ, M. B., et al. (2014). SPEACS trial. *Heart & Lung, 43*(2), 89–98. https://doi.org/10.1016/j.hrtlng.2013.11.010
5. Talevski, J., et al. (2020). Teach-back systematic review. *PLoS ONE, 15*(4), e0231350. https://doi.org/10.1371/journal.pone.0231350
6. Karliner, L. S., et al. (2007). *Health Services Research, 42*(2), 727–754. https://doi.org/10.1111/j.1475-6773.2006.00629.x

The full list with verification levels is in [RESEARCH.md](RESEARCH.md). None of these sources evaluated Kinig.

## Prototype limitations

- Not clinically validated; not tested with patients or clinicians; not a nurse-call, alert or diagnostic system.
- Filipino voice pack: 0/157 recordings. Filipino speech depends on device voices (on the test laptop: none in Chrome, online-only in Edge).
- Filipino wording and pictograms have not been reviewed by native speakers or tested for comprehension.
- Only Chromium has been tested; Safari, Firefox, real devices, physical switches and manual screen-reader testing are outstanding.

---

## Two-minute pitch

> **(0:00)** Imagine you're awake in a hospital bed with a tube in your throat. Your left shoulder hurts. You can't say it. The nurse asks, "Okay ka?" and you nod, because nodding is all you have.
>
> **(0:20)** Research on communication aids in intensive care is still uncertain, but it keeps pointing to the same things: give patients the means to communicate, train the staff, and check what was understood. Tools exist: paper boards, VidaTalk, Cboard, free ICU apps. Most of them stop when the patient points.
>
> **(0:40)** Kinig closes the loop. The patient taps the left shoulder and "pain": *Masakit ang kaliwang balikat ko.* The nurse sees it in English as well. The nurse says back what they understood, "right shoulder?", and the patient says *Hindi*. The nurse checks again. Confirmed. Nothing was guessed, and the patient's words were never rewritten.
>
> **(1:10)** It adapts to the person: a full board, six big buttons, just Yes/No, or one switch. It runs in any browser with no account, works offline, prints on paper, and keeps nothing after the session ends.
>
> **(1:35)** It is a prototype. It hasn't been tested with patients, and the Filipino voice recordings don't exist yet. Our next step is review by Filipino nurses and a supervised pilot. Care begins with listening. Kinig helps make sure what we hear is what the patient meant.

## Three-minute live demo

Use https://kinig.vercel.app/ (or run `npm run build && npm run start` locally). All content is fictional.

| Time | Do | Say |
|---|---|---|
| 0:00 | Open `/` in a fresh window; let the 4-second opening play | "The two dots in *kinig* are two people." |
| 0:15 | **Open Kinig** → **FIL** → **Katawan** → tap the shoulder on the viewer's right → **Sakit** → **Ipakita ang mensahe ko** | "Three taps. His left is on our right, and it's labelled." |
| 0:45 | Point at the Filipino message and the English line | "Fixed phrase pairs, not machine translation." |
| 1:00 | **Tiyakin ang pagkaunawa** → type "Masakit ang kanang balikat mo" | "The nurse heard *right*. Kinig doesn't detect that. The patient does." |
| 1:20 | Patient taps **Hindi** → **Tiyakin muli** → retype "…kaliwang balikat…" → **Oo** | "Confirmed means understood: not consent, not care given." |
| 1:50 | **Tagapag-alaga → Paraan ng pakikipag-usap → Oo / Hindi + Malaking display** | "Tired later? Four huge answers. He chooses." |
| 2:15 | **Tagapag-alaga → Communication passport** → tick two options → **Ipakita ang card** | "For the next shift. No name, no diagnosis." |
| 2:35 | DevTools → Network → Offline → reload → tap **Oo** | "The Wi-Fi drops; it still works." |
| 2:50 | **Tagapag-alaga → Burahin ang session** | "Next patient: everything is gone." |

If asked about speech: show **Mga setting → Boses** ("0 / 157" recordings; device voice availability), and explain why online voices are off by default.

## Ten hard questions

1. **"Hasn't this been done?"** Partly, yes. VidaTalk, Cboard and free ICU apps exist and several are stronger. We claim no unique feature; our bet is the combined workflow for Philippine wards: bilingual pairs, check-and-correct, adaptable access, zero install.
2. **"Where's your evidence it works?"** There isn't any yet, and we say so. The literature supports communication aids in general at low certainty. Kinig needs simulation testing and then a supervised pilot.
3. **"Why should a busy nurse do an extra step?"** They don't have to. The Loop is optional. Use it when a misunderstanding would matter, such as which side hurts.
4. **"What if the patient answers 'yes' to everything?"** Then confirmation is unreliable. Kinig says confirmation is not a finding, and clinical judgement stays with staff.
5. **"Is the Filipino correct?"** It's a first draft. It needs review by native speakers and Filipino nurses before any pilot.
6. **"Can it speak Filipino?"** Only if the device has an on-device Filipino voice. On our laptop it doesn't. Online voices exist in Edge but are off by default because they send the text to the provider. The recording pipeline is built; the recordings are not.
7. **"Privacy and the Data Privacy Act?"** Kinig stores nothing about the patient and sends nothing by default; messages live in page memory and Clear session wipes them. We make no compliance claim; a hospital would need its DPO to review it.
8. **"What about an emergency?"** Kinig is not an alert system. Breathing-difficulty messages tell the user to press the nurse call.
9. **"How would a hospital adopt it?"** One ward, shared tablets or staff phones, the URL, a 15-minute briefing, laminated boards as backup, ethics approval and privacy review. No integration is needed.
10. **"How is it sustainable?"** Patient communication stays free. Hospitals might pay for custom phrase sets, staff training and support. That is a hypothesis we would test with nurse managers before building anything paid.

## Submission checklist

- [x] Public GitHub repository: https://github.com/sinagdevv/kinig
- [x] MIT License at the repository root; `package.json` declares `"license": "MIT"`
- [x] Third-party licences audited and preserved (MIT, ISC, Apache-2.0, BSD-3-Clause, CC-BY-4.0; fonts SIL OFL 1.1)
- [x] Fictional or synthetic data only; no real patient information
- [x] No secrets, credentials or `.env` files committed
- [x] Limitations documented honestly (README, VALIDATION.md)
- [x] Working public demo: https://kinig.vercel.app/ (board opens with no login or onboarding)
- [ ] Submit the form on the hackathon portal (manual; not done automatically)
