# Kinig: Judge questions

**Competitors already exist. Why build this?**
Yes, they do: VidaTalk (paid, 45 languages including Tagalog, a registered randomized trial), Communicare ICU (free iPad app), SCCM Patient Communicator (free, iOS/Android), Cboard (free, open source, switch scanning, offline) and paper boards. Several are more mature and better studied than Kinig. Kinig's bet is narrower: closing the loop on understanding, adapting to the patient, showing curated English and Filipino side by side, and running in a browser with no accounts or installation. Details, with evidence labels: [COMPETITIVE_ANALYSIS.md](COMPETITIVE_ANALYSIS.md).

**What changed in V2?**
A continuous body illustration with patient-relative left/right that is regression-tested for every region; a three-step body flow; a new original pictogram set (comprehension still untested); one Caregiver panel instead of five header buttons; a Loop that separates what the caregiver understood from what the patient said; on-device-only speech by default; a `/research` page with an 18-feature evidence matrix; and a new brand and landing page. See [V2_SPEC.md](V2_SPEC.md).

**Aren't these features already in competitors?**
Many are. VidaTalk lists Tagalog; SCCM's app describes two-way translation; Cboard runs on the web, offline, with scanning; several apps are free. We don't claim exclusivity. Our question is whether this combined workflow (fast bedside access, check and correct, adaptable modes, curated Filipino, nothing to install) suits a Philippine ward better. That is unproven.

**What exactly is different?**
Kinig Loop. After the patient expresses something, the caregiver checks understanding and the patient confirms, rejects or clarifies, and clarifications are added without rewriting the original. It resembles the teach-back method, which we credit. We have not found the same patient-confirmed loop described for the competitors above, but we have not seen every product in use, so we don't claim it is unique.

**Why does it matter in the Philippines?**
Bedside conversation often happens in Filipino or Taglish, while staff document in English. Kinig shows both at once from curated pairs, so neither side relies on a guess or on machine translation. It runs on phones and tablets hospitals or families already have, works offline when Wi-Fi drops, and the paper board works with no device at all. Wording still needs review by Filipino nurses and native speakers, and other Philippine languages are not supported yet.

**Is it clinically safe?**
It is a communication aid, not a medical device. It does not call staff, diagnose, triage, recommend treatment, or authorize food or fluids. Breathing-difficulty messages tell the user to use the nurse call. "Confirmed" explicitly does not mean consent, care given or a clinical finding. Nothing advances on a timer. See [SAFETY.md](SAFETY.md) and the 35-scenario review in [CRITICAL_PRODUCT_REVIEW.md](CRITICAL_PRODUCT_REVIEW.md).

**How accessible is it?**
Main targets are ≥ 64 px. There are Simple and Yes/No modes, large display, high contrast, 150% text, left/right layout, assisted confirmation, single-switch scanning with pause, a keyboard path, a screen-reader structure, and a list alternative to the body figure. Automated axe-core scans show zero WCAG 2.2 AA violations on every screen we test. Not yet done: physical switch testing, manual screen-reader passes, and any testing with disabled users.

**What about patient privacy?**
No accounts, no backend, no analytics. Messages, Loop state, answers and the passport exist only in page memory and are wiped by Clear session. Only display preferences are saved on the device. A browser test checks that nothing leaves the origin and that typed notes never reach storage. We do not claim RA 10173 compliance. A hospital deployment needs DPO review.

**Does it really work offline?**
After one online visit, yes. An automated test goes offline, reloads, and uses the board, body map and printable board. Device speech offline depends on the operating system and is untested.

**How will it be sustainable?**
Communication and accessibility stay free. Hospitals might pay for custom phrase sets, approved content, staff training, managed tablets and support. That is a hypothesis we will test with nurse managers and DPOs before building anything paid. See the business section in [PRODUCT.md](PRODUCT.md).

**What are the validation limits?**
No patient, nurse or clinician has used Kinig yet. Our numbers are automated: 30 unit tests, browser tests on desktop and Pixel 7 emulation, and a scripted tap-count benchmark. These are not human usability results. Next: content review, simulation with nurses, then an ethics-approved pilot ([VALIDATION.md](VALIDATION.md)).

**How would a hospital adopt it?**
Pilot on one ward: a shared tablet or the nurses' phones, the URL bookmarked, a 15-minute staff briefing, and laminated boards for backup. No integration is needed. Blockers we expect: infection-control rules for shared devices, DPO review, and nurse time.

**Did you benchmark against competitors?**
Partly. In Cboard's public web app (default board), "I'm thirsty" took 2 taps (Kinig: 2) and "I have pain in shoulder" took 3 (Kinig: 4 including the side, which Cboard's default body board does not offer for shoulders). We could not access VidaTalk, Communicare ICU or SCCM's app. These scripted counts on our own task list are biased toward Kinig. See [BENCHMARKS.md](BENCHMARKS.md).

**Unresolved questions we are not hiding:**
Whether the Loop helps more than it slows; whether patients recognise our pictograms (Cboard's ARASAAC symbols looked clearer); whether staff want a session-only passport or need persistence; whether hospitals will pay for anything; whether Filipino wording reads naturally to patients across regions.
