# Kinig: Task benchmarks

> **V2 update (2026-12-27).** The same automated script was re-run on the V2 build (raw: `evidence/v2/benchmarks.json`; V1.1 raw: `evidence/v1.1/benchmarks.json`). Same machine, Chromium 161 headless, 1024×768, production build, fresh context per task, default settings. These are script tap counts, **not human data**.

| # | Task | V1.1 taps (patient + caregiver) | V2 taps | Change |
|---|---|---|---|---|
| 1 | Communicate thirst | 2 + 0 | 2 + 0 | same |
| 2 | Discomfort in the left shoulder | 4 + 0 | 4 + 0 | same (Body tab, place, feeling, show) |
| 3 | Request repositioning | 2 + 0 | 2 + 0 | same |
| 4 | Confirm a caregiver question | 2 + 2 | 2 + 2 | same |
| 5 | Correct a misunderstood message | 5 + 1 | 5 + 1 | same |
| 6 | Change mode to Yes/No | 1 + 2 | 1 + 3 | **+1 caregiver tap** (mode moved into the Caregiver panel) |
| 7 | Communicate bilingually | 2 + 1 | 2 + 1 | same (both languages shown with no extra tap) |
| 8 | Board offline | 2 + 0 | 2 + 0 | same |
| 9 | Clear shared-device session | 0 + 1 | 0 + 2 | **+1 caregiver tap** (moved into the Caregiver panel) |
| 10 | Location only, no sensation (new in V2) | not possible as a 3-tap flow | 3 + 0 | new |

**Honest reading:** V2 did not reduce tap counts for patients. It reorganised the screens: fewer competing controls, a three-step body flow, and secondary actions moved aside. That cost one extra caregiver tap for mode changes and session clearing. Whether the cleaner screens reduce errors or time for real people is **unmeasured**. The brief's target of at most three primary selections for a body-location message is met: place → feeling → show (Body tab first = 4 taps; 3 if already on the Body tab).

### Cboard re-run (same conditions)

| Task | Cboard (default board, app.cboard.io, "Skip for now") | Kinig V2 |
|---|---|---|
| Thirst | *drinks → I'm thirsty* = **2** | 2 |
| Pain in shoulder | *body → I have pain in → shoulder* = **3** (no left/right shoulder in the default board) | 4 including the patient's side |

The result was the same as in V1.1. Cboard boards are editable, so this describes the default vocabulary only.

### Printed board (low-technology baseline, analytic, not timed)

On Kinig's `/print` board, a patient who can point reaches any phrase in **1 point** (thirst, repositioning, yes/no). There is no body-side vocabulary on the printed board, so "left shoulder" would need pointing to the body itself or spelling. There is no speech, no confirmation step and no language switch, but setup cost is zero and it works without power. A human comparison against the printed board is part of the proposed protocol.

---

## V1.1 baseline (retained)


**What this is:** a count of the taps an automated script needs to complete nine bedside tasks. **What it is not:** human usability data. A script never hesitates, misreads or mis-taps, so its times only show that the software is responsive, not how long a patient would take. No patients, nurses or other people took part.

## Procedure

| Item | Value |
|---|---|
| Date | 2026-12-27 (Asia/Manila evening) |
| Machine | Windows 11 laptop, 16 GB RAM |
| Browser | Chromium headless shell 161 via Playwright 1.66.1, Node 24.13.1 |
| Viewport | 1024 × 768 (tablet landscape) |
| Kinig build | Production build (`next start`, port 3200), fresh browser context per task, default settings |
| Script | [`scripts/benchmark.mjs`](../scripts/benchmark.mjs). Raw output: [`evidence/benchmarks.json`](../evidence/benchmarks.json) |
| Counting rule | One tap = one click on a control. Taps are split into those the **patient** makes and those the **caregiver** makes. Typing is not used. |

## Kinig results (automated)

| # | Task | Done | Patient taps | Caregiver taps | Script time | Result shown |
|---|---|---|---|---|---|---|
| 1 | Communicate thirst | ✓ | 2 | 0 | 0.18 s | "I am thirsty." |
| 2 | Discomfort in the left shoulder | ✓ | 4 | 0 | 0.32 s | "I feel discomfort in my left shoulder." |
| 3 | Request repositioning | ✓ | 2 | 0 | 0.19 s | "Please help me change position." |
| 4 | Confirm a caregiver question | ✓ | 2 | 2 | 0.36 s | "Are you comfortable? → Yes → Confirmed by the patient" |
| 5 | Correct a misunderstood message | ✓ | 5 | 1 | 0.96 s | "I am thirsty." + added "My mouth is dry." → confirmed |
| 6 | Change communication mode (to Yes/No) | ✓ | 1 | 2 | 0.33 s | 4 answer tiles |
| 7 | Communicate bilingually | ✓ | 2 | 1 | 0.30 s | "May masakit sa akin." / "I am in pain." |
| 8 | Use the board offline | ✓ | 2 | 0 | 0.20 s | "I am thirsty." with the offline indicator shown |
| 9 | Clear a shared-device session | ✓ | 0 | 1 | 0.16 s | Message panel empty |

Notes:
- Task 5 counts 2 taps to express, then 1 caregiver tap to open the check, then *Let me clarify* + 1 phrase + *Yes*.
- Task 7: the language switch is a one-time caregiver setting. With the bridge on (the default), every curated message shows both languages with no extra taps.
- Each task also passes as a regular browser test (`tests/e2e/*.spec.ts`), on desktop and in Pixel 7 emulation.

## Competitors

| Product | Could we access it? | What was measured |
|---|---|---|
| **Cboard** (web app, app.cboard.io) | Yes: public web app, "Skip for now" without an account. Default English board, 1024×768 Chromium, same date. | **Task 1 (thirst):** *drinks* → *I'm thirsty* = **2 taps** (scripted). **Task 2:** *body* → *I have pain in* → *shoulder* = **3 taps** (scripted). The default body board offers *left hand* and *right hand* but no left/right shoulder; side for other parts was not found in the default board. **Task 3:** the default *position* folder holds spatial words (*up*, *down*, *left*…), and no "change my position" phrase was found. Not completed. Tasks 4–9 not measured. Cboard boards are fully editable, so these counts describe only the default vocabulary. Its ARASAAC pictograms were clearer and more figurative than Kinig's current pictograms. |
| **VidaTalk** | No. Paid subscription; no public demo used. | Not measured. |
| **Communicare ICU** | No. iPad/visionOS app; no Apple device available for testing. | Not measured. |
| **SCCM Patient Communicator** | No. Mobile app; not installed. | Not measured. |
| **Printed hospital board** | Kinig's own `/print` board only. | Not timed. A paper board needs zero setup but no speech, confirmation or language switch. |

We do not draw conclusions from these partial numbers. The tasks were defined by the Kinig team, and Kinig's vocabulary was written for them. That is a built-in bias in Kinig's favour.

## Measures still needed (human)

Time to communicate a need, selection errors, ease of recovery, setup burden and accessibility barriers can only come from people. The supervised protocol is in [VALIDATION.md](VALIDATION.md). It should run the same nine tasks with nurses and volunteers first, then (with ethics approval) with patients, against a printed board and at least one competitor.
