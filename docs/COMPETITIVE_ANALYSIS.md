# Kinig: Competitive Analysis and Prior Work

Access date for all web sources: 2026-12-28 (Philippine time). Pages change; anything here may be out of date.

Kinig has **not been clinically tested**. Nothing below shows that Kinig works better than any other product.

> **V2 corrections (2026-12-28).**
> 1. **VidaTalk and Tagalog.** VidaTalk lists Tagalog among 45 language profiles. Re-checked: the product page does **not** state whether the patient's and the provider's languages are shown at the same time, and does not mention platforms or offline use. Simultaneous dual-language display was **not observed** (the app was not used). Kinig should not claim simultaneous bilingual display as a difference from VidaTalk; it is only unconfirmed for VidaTalk. SCCM Patient Communicator also offers "two-way translation" in 18 languages (without Filipino).
> 2. **Cboard** already runs as a web app, works offline on Chrome desktop and Android, and offers switch scanning and printable boards. Kinig is not unique on any of these.
> 3. **Free tools exist.** Communicare ICU, SCCM Patient Communicator and Cboard are free. Being free is not a differentiator.
> 4. **Positioning reframed** (section 5): Kinig's case rests on fitting a combined workflow to a defined Philippine bedside setting, not on capabilities no one else has.
> Numbered evidence for each Kinig feature is in [EVIDENCE_MATRIX.md](EVIDENCE_MATRIX.md).

---

## 1. Method and evidence labels

Each product was checked against its official page, app-store listing or code repository. A small number of independent sources (peer-reviewed papers, trial registry) were added where found. Each claim carries one label:

| Label | Meaning |
|---|---|
| **[Observed]** | Seen directly on the official page, app-store listing or repository on the access date. Says only that the page states it, not that it is true or works well. |
| **[Vendor claim]** | A qualitative or outcome claim made by the vendor about its own product (for example "evidence-based"). Not independently checked. |
| **[Independent research]** | From a peer-reviewed paper or trial registry not published by the vendor. |
| **[Kinig hypothesis]** | Our assumption or design intent. Not tested. |

Rules used in this document:

- **"Not stated publicly"** means the feature was not described on the pages checked. It does **not** mean the product lacks it.
- **"Not verified"** means a page failed to load or a detail could not be confirmed.
- Prices are copied as shown and may vary by region, tax or contract.

---

## 2. Product profiles

### 2.1 VidaTalk (Vidatak)

Sources: https://www.vidatak.com/product, https://www.vidatak.com/pricing, https://www.vidatak.com/, https://www.vidatak.com/research

- **What it is.** "The complete patient communication platform" for patients with limited English proficiency (LEP) and patients needing AAC; aimed at providers, caregivers and family. [Observed]
- **Features.** Communicates "basic needs, emotions, and pain levels and locations"; typing and finger drawing; caregiver-facing communication. [Observed]
- **Languages.** "45 Language Profiles", including Tagalog. [Observed] Whether patient and provider languages are displayed simultaneously: **not stated publicly** on the product page (re-checked 2026-12-28); the page says only that VidaTalk "overcomes any language or speech barrier in real time". [Vendor claim]
- **Pricing.** Unit $300/month (single ICU or unit); Department $750/month (multiple units, training, usage dashboard); Hospital $1,800/month (entire hospital, customization available); Enterprise "custom pricing". "17% OFF" for annual billing. No free trial mentioned. [Observed]
- **Privacy.** Home page states the product is "HIPAA-compliant". [Vendor claim]
- **Evidence.** Product page calls it "evidence-based" and the home page says it was "built on NIH-funding with academic partners". [Vendor claim] The research page lists publications, including Shin, Happ and Tate on family communication (*Intensive and Critical Care Nursing*, 2021) and a family-symptoms pilot (*Heart & Lung*, 2024). [Observed, titles only; papers not read]
- **Trial registry.** NCT02921776, "Improving Outcomes for Mechanically Ventilated Patients With the Digital EZ Board", sponsor Ohio State University, randomized parallel design, 147 participants (actual), Feb 2018 – Jun 2019, status completed, results posted. Arms include VidaTalk tablet app vs. attention-control tablet. [Independent research, registry record; posted results not read]
- **EZ Board.** Vidatak's printed picture-and-word board is referenced in the trial documents as the template for VidaTalk. A dedicated EZ Board product page was not found on vidatak.com. **Not verified** as a current product.
- **Platforms / offline / install.** Not stated publicly on the pages checked. The trial used Android tablets. [Independent research]

### 2.2 Communicare ICU (Communicare OU)

Source: https://apps.apple.com/ph/app/communicare-icu/id1506614986 (Philippine App Store)

- **Platforms.** iPad (iPadOS 10.0+) and Apple Vision (visionOS 1.0+). [Observed]
- **Price.** Free; no in-app purchases shown. [Observed]
- **Version.** 2.7, 26 March 2023. [Observed]
- **Languages.** English, Arabic, Dutch, Estonian, French, Russian. Filipino/Tagalog not listed. [Observed]
- **Features.** "Over 120 available phrases covering essential needs"; phrases spoken aloud; phrase search and creating new phrases; pain location, type and intensity; illustrations. [Observed]
- **Privacy label.** Usage data and product interaction collected, "not linked to your identity". [Observed]
- **Ratings (PH store).** Not enough ratings to display. [Observed]
- **Independent review.** Dind et al. (2021) evaluated nine ICU communication apps in a preclinical (bench) analysis and wrote: "Among free apps, CommuniCare appears to be the most user-friendly." [Independent research, authors' opinion]

### 2.3 Patient Communicator (Society of Critical Care Medicine, SCCM)

Sources: https://www.sccm.org/clinical-resources/patient-and-family, https://apps.apple.com/us/app/patient-communicator/id732242570. Google Play listing (com.sccm.thumbsup): **not verified (page failed to load usable content)**; SCCM's page links to it.

- **Purpose.** "Designed to improve communication among patients, families, and caregivers"; addresses "mechanical ventilation, hearing or speech limitations, language barriers". [Observed]
- **Publisher.** A professional society (SCCM), not a commercial vendor. [Observed]
- **Price.** Free. [Observed]
- **Platforms.** iPhone, iPad, Apple Vision (iOS/iPadOS 16.0+); Android per SCCM link. [Observed]
- **Version.** 3.5 (App Store). [Observed]
- **Languages.** Two-way translation in 18 languages: English, Spanish, Mandarin, Dutch, Hindi, French, Italian, Portuguese, Russian, Swedish, Czech, Polish, Turkish, Ukrainian, Lithuanian, Arabic, German, Japanese. Filipino/Tagalog not listed. [Observed]
- **Features.** Body scale to show where pain, itching and nausea are felt and their intensity; "more than 30 translatable phrases"; icons and emojis for emotions and needs; ICU digital diary; ICU glossary; pediatric content. [Observed]
- **Privacy label.** "The developer does not collect any data from this app." [Observed]
- **Ratings (US store).** 4.5/5 from 11 ratings. [Observed]

### 2.4 Cboard (open source)

Sources: https://www.cboard.io/en/, https://github.com/cboard-org/cboard, GitHub API listing of `src/translations`

- **What it is.** "A free web application for children and adults with speech and language impairments, facilitating communication with pictures and text-to-speech." General-purpose AAC, not hospital-specific. [Observed]
- **Platforms.** Web (app.cboard.io), Android, iOS, Windows, Amazon. [Observed]
- **Price / licence.** Free; code GPLv3; Mulberry symbols CC BY-SA 4.0; ARASAAC symbols CC BY-NC-SA 4.0. [Observed]
- **Languages.** Website says 46 languages; README says "over 40". [Observed] No Filipino/Tagalog (`fil`/`tl`) file was present in the repository's `src/translations` folder on the access date. Users can still write their own board labels in any language. [Observed]
- **Offline.** Offline on Chrome desktop/Android; README says it works offline when device voices are used. [Observed]
- **Access.** Switch scanning listed in README. [Observed]
- **Personalization.** Editable boards, personal photos; registered users can save boards to an account; cloud sync needs a backend. Printable boards (PDF export). [Observed]
- **Community.** 776 GitHub stars; listed as a Digital Public Good. [Observed]

### 2.5 General AAC apps (not hospital-specific)

- **Proloquo2Go (AssistiveWare).** https://www.assistiveware.com/products/proloquo2go. iOS and macOS; iOS price shown as US$249.99–299.99 depending on region; English, Spanish, French, Dutch (Filipino not listed); 27,000+ symbols; alternative access methods for motor and vision disabilities; aimed at nonspeaking children and adults (autism, cerebral palsy, Down syndrome). Hospital use not stated publicly. [Observed]
- **TD Snap (Tobii Dynavox).** https://www.tobiidynavox.com/pages/td-snap. Runs on dedicated devices including eye-gaze devices; page sets include Scanning and Aphasia; price and languages not stated on the page checked. [Observed]

These are mature AAC systems for long-term users. They are listed for context; they target a different situation (lasting disability, personal device, SLP-led setup) than short-term bedside use.

### 2.6 Printed hospital communication boards

- **Generic low-tech boards.** Pictures, words and letters on paper or laminate. Systematic-review evidence is summarised in [RESEARCH.md](RESEARCH.md) (S1, S2, S5): low-certainty evidence for patient satisfaction; uptake tends to fall over time. [Independent research]
- **Patient-Provider Communication Forum** (patientprovidercommunication.org). **Not verified (page returned HTTP 403).** A search result describes the site as hosting articles, an annotated bibliography, case examples, examples of patient-provider materials and an international newsletter, co-chaired by Sarah Blackstone; this was not confirmed on the site itself.
- **Vidatak EZ Board.** See 2.1; not verified as a current product.

### 2.7 Other apps seen but not profiled

Search results surfaced further ICU apps (for example "ICU Communication App", "Talkboard - Communicator", "AT Elements ICU", and YoDoc, which Dind et al. (2021) rated most suitable for routine ICU use). Their listings were not checked. **Not verified.**

---

## 3. Comparison matrix

Legend: **Yes** = stated on the official page/listing/repo ([Observed]); **NSP** = not stated publicly (does not mean absent); **NV** = not verified (page failed or detail unclear). Kinig entries describe the design as built or in development, not proven performance.

| Dimension | VidaTalk | Communicare ICU | SCCM Patient Communicator | Cboard | Printed boards | Kinig |
|---|---|---|---|---|---|---|
| Target population | LEP and AAC patients, providers, family | ICU patients | Patients, families, caregivers in critical care (adult and pediatric) | Children and adults with speech/language impairments (general AAC) | Non-speaking patients (varies by board) | Conscious adult inpatients who cannot speak |
| Platforms | NSP (trial used Android tablets) | iPad, Apple Vision | iPhone, iPad, Apple Vision, Android | Web, Android, iOS, Windows, Amazon | Paper | Any modern browser (PWA) |
| Installation | NSP; hospital subscription | App Store install | App Store / Google Play install | Web or app store | None | Open a URL; optional install as PWA |
| Languages | 45 | 6 | 18 | 46 (site) / 40+ (README) | Varies | 2 (English, Filipino) |
| Filipino / Tagalog | Yes (Tagalog listed) | Not listed | Not listed | No UI translation file observed; custom labels possible | Varies; NV | Yes (first-draft wording, not reviewed by native-speaker clinicians) |
| Both languages shown at once | NSP (not observed) | NSP | NSP ("two-way translation" stated) | NSP | Possible on bilingual boards; NV | Yes for curated phrases (can be turned off) |
| Offline | NSP | NSP | NSP | Yes (Chrome desktop/Android) | Yes (inherent) | Yes after first visit [Kinig hypothesis that this fits ward conditions] |
| Symbol communication | NSP (menus and pain locations stated) | Yes (illustrations) | Yes (icons, emojis) | Yes (symbol libraries) | Yes (typical) | Yes (illustrated phrase board, pictogram builder) |
| Body-based communication | Yes (pain locations) | Yes (pain location, type, intensity) | Yes (body scale: pain, itching, nausea, intensity) | NSP | Often (varies) | Yes (front/back map, patient's left/right, list alternative) |
| Phrase composition | Typing, drawing | Custom phrases, search | NSP | Yes (symbol sentences, TTS) | Letter boards | Deterministic pictogram builder, typing |
| Adaptive accessibility | NSP | NSP | NSP | Yes (customizable boards) | Fixed | Standard, simplified, yes/no, scanning, large display modes |
| Switch scanning | NSP | NSP | NSP | Yes | Partner-assisted scanning possible; NV | Yes (single switch via Space/Enter; no hardware-switch drivers) |
| Caregiver involvement | Yes (caregivers informed) | NSP | Yes (two-way translation, family diary) | NSP | Yes (partner reads board) | Yes (caregiver questions, Kinig Loop) |
| Confirmation workflow | NSP | NSP | NSP | NSP | Informal (staff ask) | Yes: Kinig Loop (express → caregiver checks → patient confirms/rejects/clarifies) |
| Personalization | Customization on Hospital/Enterprise plans | Create phrases | NSP | Extensive (own boards, photos) | Handwritten notes | Session-only communication passport; no saved boards |
| Privacy architecture | "HIPAA-compliant" [Vendor claim]; architecture NSP | Usage data collected, not linked to identity | No data collected (label) | Optional account with cloud sync | Paper; no data | No backend, no accounts; only UI prefs stored locally |
| Pricing (public) | $300–$1,800/month; enterprise custom | Free | Free | Free (open source) | Low (printing) | Free (hackathon MVP) |
| Institutional deployment | Yes (unit/department/hospital plans, training, usage dashboard) | NSP | NSP | NSP | Common in hospitals | None; no deployments |
| Clinical evidence | Registered RCT (NCT02921776) and listed publications | Bench review only (Dind 2021) | NSP; bench review (Dind 2021) included it | Not reviewed | Low-certainty review evidence (RESEARCH S1, S2) | None |
| Ease of adoption | Requires procurement and subscription | Free install; iPad only | Free install; iOS and Android | Free; web or app | Very low barrier | Low barrier by design [Kinig hypothesis]; untested in practice |

---

## 4. Where competitors are clearly stronger

- **Maturity.** VidaTalk, Communicare ICU, SCCM Patient Communicator and Cboard are released, maintained products. Kinig is a hackathon MVP.
- **Languages.** VidaTalk (45, including Tagalog), Cboard (40+) and SCCM (18) cover far more languages than Kinig (2). VidaTalk already offers Tagalog.
- **Evidence.** VidaTalk has a completed randomized trial registration and peer-reviewed publications. Printed boards have review-level evidence. Kinig has none.
- **Institutional backing.** SCCM is a professional society; VidaTalk offers training, dashboards and hospital-wide plans. Kinig has no organisation behind it.
- **Cost and access.** Communicare ICU, SCCM Patient Communicator and Cboard are free; Cboard is also a no-install web app with offline use and switch scanning.
- **Platform reach.** Cboard runs on web plus four app platforms; SCCM's app is on iOS and Android.
- **Personalization.** Cboard supports full board editing and personal photos; Communicare supports custom phrases. Kinig's content is fixed in this version.
- **Speech output and content depth.** Communicare (120+ phrases with speech), Proloquo2Go (27,000+ symbols) and TD Snap have far larger vocabularies.

---

## 5. Kinig positioning

Every individual capability in Kinig exists somewhere else: Tagalog (VidaTalk), free use (Communicare ICU, SCCM, Cboard), web and offline use and switch scanning (Cboard), body-based pain location (VidaTalk, Communicare ICU, SCCM), two-way caregiver exchange (SCCM), paper boards (everywhere). Kinig's proposition is therefore **workflow fit for a defined setting**: Philippine hospital wards with conscious adult patients who cannot speak, staff working in English and Filipino, shared or borrowed devices, uncertain connectivity and Data Privacy Act review. For that setting it combines, in one free URL, the pieces below. Whether the combination is better than a printed board plus an existing app is untested.

Kinig is built around four design choices:

1. **Adaptive communication.** The same content can be used through standard, simplified, yes/no, single-switch scanning or large-display modes, plus a printable board, so the interface can follow the patient's changing ability.
2. **Closed-loop understanding (Kinig Loop).** The caregiver restates what they understood and the patient confirms, rejects or clarifies, with the original message kept. This adapts the established teach-back / read-back idea (see section 7) to a non-speaking patient.
3. **Filipino-first bilingual communication.** Curated English and Filipino shown together, so patient and staff can each read their stronger language. The Filipino wording still needs native-speaker and clinical review. Curated phrase pairs are not interpretation.
4. **Low-friction bedside deployment.** Open a URL, works offline after the first visit, no accounts, no backend, nothing stored except display preferences.

All four are **[Kinig hypothesis]**: design intentions, not tested benefits. Kinig does not claim to be the first or the best tool for any of these, and does not claim exclusive capabilities. VidaTalk already offers Tagalog (simultaneous display not stated publicly); SCCM's app already supports two-way, caregiver-involved communication; Cboard already offers a free web app, offline use, switch scanning and printable boards; Communicare ICU, SCCM and Cboard are free. The Kinig Loop is inspired by communication checking and repair; it is not a validated teach-back implementation (see [RESEARCH.md](RESEARCH.md), section 6).

---

## 6. Unresolved competitive questions

1. Do VidaTalk, Communicare ICU or SCCM Patient Communicator include confirmation or read-back steps not described publicly? We did not use the apps.
2. How good is VidaTalk's Tagalog content, and is it used in Philippine hospitals? Not researched.
3. What did NCT02921776 find? Posted results were not read.
4. Do any of these products work offline at the bedside? Not stated publicly for three of them.
5. Is a two-language tool enough on Philippine wards, given Cebuano, Ilocano, Hiligaynon and other languages? Unvalidated.
6. Would Philippine hospitals choose a free, unsupported web tool over a supported subscription product or a printed board? Unknown; procurement, infection control and device availability were not researched.
7. Does the Kinig Loop reduce misunderstanding enough to justify the extra steps for a tired patient? Untested.
8. Would a session-only passport (cleared on Clear session) be useful, or do staff need information that persists across shifts? Unknown.

---

## 7. Prior work acknowledged

### 7.1 Teach-back and closed-loop communication

The Kinig Loop resembles the **teach-back** method, in which a clinician checks understanding by having the other person restate it, and the closed-loop / read-back patterns used in team communication. Kinig reverses the usual direction: the **caregiver** restates what they understood and the **patient** confirms.

- **Talevski J, Wong Shee A, Rasmussen B, Kemp G, Beauchamp A.** "Teach-back: A systematic review of implementation and impacts." *PLoS One*. 2020;15(4):e0231350. doi:10.1371/journal.pone.0231350. https://pmc.ncbi.nlm.nih.gov/articles/PMC7156054/ Defines teach-back as "asking patients to explain in their own words what a health provider has just told them. Any misunderstandings are then clarified by the health provider and understanding is checked again." 20 studies; effective in 19 of 20, with implementation poorly described. [Independent research]
- **AHRQ Health Literacy Universal Precautions Toolkit, Tool 5 ("Use the Teach-Back Method").** https://www.ahrq.gov/health-literacy/improve/precautions/tool5.html, and AHRQ TeamSTEPPS "Tool: Teach-Back" https://www.ahrq.gov/teamstepps-program/curriculum/communication/tools/teachback.html. **Not verified (both pages returned HTTP 403).** Search-result snippets describe teach-back as "a way of checking understanding by asking patients to state in their own words what they need to know or do about their health"; this wording was not confirmed on the page.

No evidence was found that teach-back has been tested in the reverse direction (caregiver restates, non-speaking patient confirms). The Kinig Loop is therefore an adaptation, not an evidence-based intervention.

### 7.2 Communication passports and hospital passports

Kinig's session-only passport borrows from established, mostly paper-based practice:

- **Personal Communication Passports (CALL Scotland, Sally Millar).** Education Scotland describes communication passports as "person-centred booklets for children, young people and adults who cannot easily speak for themselves" and links to CALL Scotland's Personal Communication Passports. https://education.gov.scot/resources/communication-passports (published 01/01/2017; page shows last updated 09/11/2026). [Observed] Attribution of the approach to Sally Millar at CALL Scotland is from search results and conference handouts; CALL Scotland's own passport page returned HTTP 404. **Partly verified.**
- **"This is me" (Alzheimer's Society).** A leaflet for people with dementia, delirium or communication difficulties recording background, preferences and routines; usable "at home, in hospital, in respite care or in a care home"; fillable PDF or printed; endorsed by the Royal College of Nursing since 2010; fourth edition. https://www.alzheimers.org.uk/get-support/publications-factsheets/this-is-me [Observed]
- **NHS hospital passports (learning disability).** NHS: "A hospital passport is a document about you and your health needs", including "your interests, likes, dislikes, how you communicate and any reasonable adjustments", and can cover "how to tell if you are in pain". https://www.nhs.uk/conditions/learning-disabilities/going-into-hospital/ (page reviewed 24 September 2025). [Observed] Mencap's hospital passport page returned HTTP 403: **not verified**. Many NHS trusts publish their own templates (seen in search results, not reviewed).

Difference: these passports are usually paper documents that travel with the person. Kinig's version is session-only and printable, and is deleted when the session is cleared. Whether that trade-off (privacy vs. continuity) is useful is an open question (section 6, item 8).

---

## 8. Sources

| Source | URL | Status |
|---|---|---|
| VidaTalk product | https://www.vidatak.com/product | Loaded |
| VidaTalk pricing | https://www.vidatak.com/pricing | Loaded |
| VidaTalk home / research | https://www.vidatak.com/ , https://www.vidatak.com/research | Loaded |
| ClinicalTrials.gov NCT02921776 | https://clinicaltrials.gov/study/NCT02921776 | Loaded via registry API; results not read |
| Communicare ICU (PH store) | https://apps.apple.com/ph/app/communicare-icu/id1506614986 | Loaded |
| SCCM patient and family | https://www.sccm.org/clinical-resources/patient-and-family | Loaded |
| SCCM Patient Communicator (App Store) | https://apps.apple.com/us/app/patient-communicator/id732242570 | Loaded |
| SCCM Patient Communicator (Google Play) | https://play.google.com/store/apps/details?id=com.sccm.thumbsup | Not verified (no usable content) |
| Cboard site / repo | https://www.cboard.io/en/ , https://github.com/cboard-org/cboard | Loaded |
| Proloquo2Go | https://www.assistiveware.com/products/proloquo2go | Loaded |
| TD Snap | https://www.tobiidynavox.com/pages/td-snap | Loaded |
| Dind AJ, Starr JS, Arora S. "iPad-based Apps to Facilitate Communication in Critically Ill Patients with Impaired Ability to Communicate: A Preclinical Analysis." *Indian J Crit Care Med*. 2021;25(11):1232–1240 | https://pmc.ncbi.nlm.nih.gov/articles/PMC8608643/ | Loaded (abstract-level) |
| Patient-Provider Communication Forum | https://patientprovidercommunication.org/ | Not verified (HTTP 403) |
| Talevski et al. 2020 (teach-back review) | https://pmc.ncbi.nlm.nih.gov/articles/PMC7156054/ | Loaded |
| AHRQ Tool 5 / TeamSTEPPS Teach-Back | see 7.1 | Not verified (HTTP 403) |
| Education Scotland, Communication Passports | https://education.gov.scot/resources/communication-passports | Loaded |
| CALL Scotland passports | https://www.callscotland.org.uk/information/communication-passports/ | Not verified (HTTP 404) |
| Alzheimer's Society "This is me" | https://www.alzheimers.org.uk/get-support/publications-factsheets/this-is-me | Loaded |
| NHS, going into hospital (learning disabilities) | https://www.nhs.uk/conditions/learning-disabilities/going-into-hospital/ | Loaded |
| Mencap hospital passport | https://www.mencap.org.uk/advice-and-support/health/health-guides | Not verified (HTTP 403) |
