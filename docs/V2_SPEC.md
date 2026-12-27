# Kinig V2: Specification and change record

V2 refines V1.1. It keeps the architecture (static Next.js, no backend), every safety boundary, the privacy model and the test suite. The V1.1 source is backed up at `../kinig-v1.1-backup/`, with baseline evidence in `evidence/v1.1/`.

## 1. Audit of V1.1 (baseline)

| Concern | V1.1 evidence | V2 response |
|---|---|---|
| Landing read like a static document | `evidence/v1.1/screenshots/09-landing-1440.png` | Editorial landing with working demos (hero message, Loop walkthrough, body map, real boards) and a brand opening. |
| Body figure looked like a disconnected robot | `evidence/v1.1/screenshots/14-15-body-*.png` | Continuous neutral silhouette with separate interaction regions clipped to it. |
| Pictograms weaker than ARASAAC (V1.1 Cboard comparison) | `evidence/v2/pictograms-v1.1.png` | 39 original figurative pictograms with people, objects and actions (`evidence/v2/pictograms-contact-sheet.png`). Comprehension **untested**. |
| Too many competing actions | V1.1 header had 5 controls; message panel had 4 equal buttons | Header: language + one **Caregiver** button. Message panel: one large **Speak**; Show large / Check understanding / Clear as quieter secondary actions, shown only when there is a message. |
| Simplified mode wasted space (5 + 1 orphan) | `public/shots/mode-simple.png` (V1.1) | 3×2 landscape / 2×3 portrait grid that fills the height. Wait replaces Not sure (Not sure stays in Yes/No mode). |
| Conversation felt like a form | `evidence/v1.1/screenshots` | Two parties (caregiver card, patient card), a 3-step indicator, read-aloud, and a large answer before confirming. |
| Research not tied to features | `docs/RESEARCH.md` v1.1 | `docs/EVIDENCE_MATRIX.md` + `/research` page (18 features, 31 verified/labelled references). |
| Weak brand identity | — | Wordmark with two i-dots as two participants, lockup, mono/dark variants, OG image, opening animation. |

## 2. What changed

**Patient application**
- Body: progressive steps **1 Where → 2 What does it feel like (optional) → 3 Show my message**. Sensations now include *Something else* and *Not sure*. Location alone is a valid message. The number is hidden behind "Add a number (optional)". There is a live **Draft** preview, selected-place chips with remove and Undo, Whole/Upper/Lower zoom, and an elbow region. The list view is grouped.
- Message panel: the patient's message is the main element. Speak is primary. Actions appear only when relevant. The bilingual line is unchanged.
- Kinig Loop: optional **"Caregiver understood"** field, so the caregiver's interpretation is shown separately and never replaces the patient's words.
- Drafts versus the displayed message: the builder and body previews are labelled *Draft, not shown yet*. The displayed message persists across tabs.
- Caregiver panel: Communication mode, Communication passport, Accessibility settings, Clear session.
- Passport: a bedside card with the order *Preferred language → How I prefer to communicate → What helps me understand → What gives me enough time → Other*, with device settings shown separately. Printing asks first and reminds the user to handle copies as patient information.
- Speech privacy: **on-device voices only by default**. Online voices need an explicit setting, because they may send text to a provider.

**Public pages**
- `/`: opening animation (skippable, once per session, never with reduced motion, never on `/app`, `/print` or `/research`), hero with a fictional bilingual message, bedside illustration, interactive Loop walkthrough including a left/right misunderstanding, live body map, real mode boards including a scanning demo, feature-specific citations, final call to action.
- `/research`: clinical problem, method, thematic review, 18-row evidence matrix, existing systems, Philippine context, accessibility, limitations, proposed evaluation, numbered APA references with verification labels.
- `/brand`: logo sheet (not indexed).

**Isolation:** landing demos use `KinigProvider isolated`. They never read or write stored preferences and never change `<html>` attributes (browser-tested).

## 3. Measured interaction counts (automated script, same tasks as V1.1)

See [BENCHMARKS.md](BENCHMARKS.md) for the full table. The headline changes are summarised there honestly, including the one task that became **slower** (Clear session went from 1 to 2 caregiver taps because it moved into the Caregiver panel).

## 4. Not done in V2 (cut or deferred)

- Pictogram comprehension testing (protocol proposed in RESEARCH.md).
- Row-column scanning; dwell selection.
- Outlined SVG wordmark files for print partners.
- Native-speaker review of Filipino.
- Real-device, Safari, Firefox, screen-reader and physical-switch testing.
