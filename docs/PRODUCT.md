# Kinig: Product

*Kinig* is the Filipino root word of *makinig*, "to listen".

## Positioning

> **Kinig is a bedside communication companion for awake patients who cannot speak, starting in Philippine hospitals. It helps the patient express a need, and helps the caregiver confirm they understood it, in English and Filipino, on any phone or tablet browser, without accounts or installation.**

It covers the whole exchange: **Express → Understand → Confirm → Clarify**. Kinig is not a medical chatbot, a translator or a general-purpose AAC system. Mature tools exist and are stronger in several areas: see [COMPETITIVE_ANALYSIS.md](COMPETITIVE_ANALYSIS.md). Kinig focuses on four connected strengths, all **hypotheses until tested**:

| Strength | What it means in the product |
|---|---|
| **Adaptive communication** | Full board, Simple (6), or Yes/No (4), plus Large display, Scanning, Confirm-each-choice and Read-aloud, chosen with the patient, never from a diagnosis. |
| **Closed-loop understanding** | Kinig Loop: the caregiver checks, and the patient confirms, rejects or clarifies, without the original being rewritten. |
| **Filipino-first bilingual** | Every curated message shown in the patient's language and the caregiver's at once, from fixed phrase pairs. VidaTalk also offers Tagalog, and SCCM's app describes two-way translation. Whether they show both languages at once is not stated publicly, so Kinig claims no exclusive capability here. |
| **Low-friction deployment** | A URL. Works offline after the first visit. No login, no backend, no patient data. A paper board is included. |

## Problem

Adults in hospital who are awake but cannot speak, because of a breathing tube, a tracheostomy, recent surgery, or some neurological conditions, often cannot tell staff about pain, thirst, fear or simple preferences. Staff fall back on yes/no questions and guessing. Even when a patient points to a board, the caregiver may misread it, and nothing checks the interpretation. See [RESEARCH.md](RESEARCH.md).

## Who it is for (first version)

- **Primary:** conscious adult inpatients who cannot speak but can reliably point, tap, or press one key or switch.
- **Secondary:** nurses, doctors, therapists and family at the bedside.
- **Not suited** to everyone: see "Who Kinig may not suit" in [CRITICAL_PRODUCT_REVIEW.md](CRITICAL_PRODUCT_REVIEW.md).

## Features

| Area | What happens |
|---|---|
| **Communicate** | Quick answers (Yes, No, Not sure, Wait) always visible. Eight illustrated topics lead to phrases, two taps to any phrase. Sentence builder (*I feel* + *pain* + *left shoulder*). ABC keyboard with Ñ and NG. |
| **Body** | Front and back figure with face, hair and spine cues and R/L markers. The patient's own left and right. List alternative. Sensation and optional 0–10. The caregiver summary states only what was selected. |
| **Message panel** | Stays until cleared. Speak in either language (a missing voice is reported). Show large or turn around. **Check understanding** starts Kinig Loop. |
| **Kinig Loop** | States: *Message expressed* → optional *Caregiver has seen it* → *Checking understanding* → *Clarification needed* / *Patient asked to wait* → *Understanding confirmed by the patient*. Patient replies: Yes, No, Not sure, Please repeat, Let me clarify, Wait. Clarifications are added beside the original. Nothing advances on a timer. Optional: a normal message shows immediately without it. |
| **Bilingual bridge** | Curated text in both languages at once, labelled. Typed text is shown as written and marked "No verified translation". Can be turned off. |
| **Conversation** | The caregiver picks or writes a question, shown bilingually when curated. The patient answers (Yes, No, Not sure, Wait, Please repeat, Let me clarify) and then confirms. |
| **Modes** | Header **Mode** button opens one screen with Board cards (Full / Simple / Yes-No) and Adaptation cards (Large display, Scanning, Confirm each choice, Read aloud), designed for the patient to see and choose. |
| **Communication passport** | Optional, session-only: ways I communicate, what helps me (extra time, repeat questions, simple words, one question at a time), my own words, plus current display preferences. Bedside card, full-screen view, printable card. No name, ID or diagnosis. |
| **Shared device** | **Clear session** wipes the message, Loop, body selection, conversation answers and passport. Display preferences stay. |
| **Fallbacks** | Offline after the first visit. Printable bilingual board at `/print`. |

## Design decisions

- **Express first, confirm when it matters.** The Loop is one tap away but never in the way.
- **Never rewrite the patient.** No AI, no paraphrase. Additions are appended and labelled.
- **No timers.** Silence, inactivity or "Wait" never become an answer.
- **Generic vs. patient-specific data.** Display preferences persist on the device (not sensitive). Anything about the patient (messages, answers, passport) lives only in memory for the session.
- **Three tabs and two header buttons.** No dashboard, no login, no patient list.

## Business model (hypotheses, not validated)

Nothing here has been tested with buyers. There is no payment code, and none is planned before validation.

| | Free, always | Possible institutional offering |
|---|---|---|
| What | Board, body map, builder, Loop, bilingual phrases, modes, scanning, passport, offline, printable board | Hospital-specific phrase sets and printed boards; staff onboarding and training; managed deployment (hospital domain, kiosk tablets); organisation-approved content review; future integrations (only after safety review); support |
| Why | Essential communication and accessibility must never sit behind a paywall. | Hospitals pay for training, content governance and support, not for a patient's ability to communicate. |

**Users:** patients, bedside nurses, family. **Buyers and decision-makers (hypothesised):** nursing service directors, ICU and ward heads, hospital IT and Data Protection Officers, rehabilitation and SLP departments, and possibly PhilHealth-accredited private hospitals first. **Procurement barriers:** device availability and infection control, DPO review under RA 10173, clinical governance sign-off, government procurement rules (RA 12009 for public hospitals, not verified in detail), staff time for training. **Competing alternatives:** paper boards (free and familiar), free apps (Communicare ICU, SCCM Patient Communicator, Cboard), paid platforms (VidaTalk), and doing nothing.

**Pricing validation plan:** (1) interview 5–10 nurse managers and DPOs in two or three Philippine hospitals about current practice and what they would pay for (training, custom boards); (2) offer a free supervised pilot (see [VALIDATION.md](VALIDATION.md)) and record the support hours used; (3) test willingness to pay for a training-plus-content package with a non-binding letter of intent. Kill criteria: no hospital willing to pilot, or DPO and infection-control barriers that a browser app cannot meet.

## Content review status

The English phrases were written for this MVP. **The Filipino wording is a first draft.** In v1.1 the body sentences were made less literal ("Masakit ang kaliwang balikat ko." instead of "May pananakit ako sa kaliwang balikat."). Native-speaker and Filipino-clinician review is still required. Open points: the polite marker *po*, regional terms (*puson*, *batok*), and whether *Tindi* reads naturally for intensity.
