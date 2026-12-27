<div align="center">

<img src="evidence/v2/brand-system.png" width="520" alt="Kinig logo system: the lowercase wordmark kinig, whose two i-dots (sage and ochre) represent two people in a conversation, and the open-ear listening symbol">

### Care begins with listening.

A bedside communication companion for adults in hospital who are awake but cannot speak.<br>
Built first for Philippine wards: Filipino and English, no account, works offline.

[The problem](#the-problem) · [Product](#the-product) · [Kinig Loop](#kinig-loop) · [Research](#review-of-related-literature) · [Where Kinig fits](#where-kinig-fits) · [Architecture](#architecture) · [Validation](#validation-and-transparency) · [Run it](#getting-started) · [Roadmap](#roadmap)

<br>

<img src="docs/images/loop-check.png" width="860" alt="Kinig message panel in Filipino: 'Masakit ang kaliwang balikat ko.' with the English line 'I feel pain in my left shoulder.' The caregiver has typed what they understood, 'Masakit ang kanang balikat mo' (right shoulder), and the patient is asked 'Tama ba?' with answers Oo, Hindi, Hindi sigurado, Pakiulit, Lilinawin ko, Sandali.">

<sub>A fictional patient says their <b>left</b> shoulder hurts. The caregiver heard <b>right</b>. Kinig shows both, and the patient can correct it.<br>
Silent walkthrough video: <a href="evidence/v2/recordings/walkthrough-1280x800.webm">evidence/v2/recordings/walkthrough-1280x800.webm</a></sub>

</div>

> [!IMPORTANT]
> Kinig is a research prototype built for a hackathon. It is **not clinically validated**, has **not been tested with patients or clinicians**, and is **not a nurse-call, alert or diagnostic system**. Keep using the hospital's nurse call and emergency procedures.

---

## The problem

A breathing tube, a tracheostomy or recent surgery can leave a conscious adult unable to speak. They may be in pain, thirsty or frightened and have no reliable way to say so. Staff fall back on yes/no questions, lip-reading and guessing. Reviews of communication with ventilated patients find it depends on the patient's condition, the methods available, staff skills and the ward environment, and recommend pairing communication tools with staff training [[6]](#ref-6). Low-technology boards can help, but are used less than gestures because of patient condition, availability and staff factors [[2]](#ref-2). Across intensive-care communication aids, the Cochrane review rates the evidence as **very low to low certainty** [[1]](#ref-1).

**Why the Philippines.** Our working assumption, not yet tested, is that bedside conversation on Philippine wards mixes Filipino, Taglish and English clinical language, so patient and caregiver may each read one language better. Kinig therefore shows every built-in phrase in Filipino and English at once. Local evidence is thin: the one Philippine study we found, a thesis on communication with post-ventilated patients, could not be loaded and is not used to support any claim [[9]](#ref-9).

**Who it is for**

| | |
|---|---|
| **Patients** | Conscious adults who cannot speak but can reliably tap, point, or press one key or switch. Not every patient can use the same interface, and not everyone should (see [who Kinig may not suit](docs/CRITICAL_PRODUCT_REVIEW.md#who-kinig-may-not-suit)). |
| **Nurses and clinicians** | Ask a short question, check what the patient meant, and clear the tablet for the next bed. |
| **Family and caregivers** | Read the patient's message in their own language, and use the patient's communication passport. |

---

## The product

All screenshots below are from the running application with fictional content.

<table>
<tr>
<td width="58%"><img src="docs/images/board.png" alt="Communication board: quick answers Yes, No, Not sure, Wait; eight illustrated topics; the patient's message 'I am thirsty.' with the Filipino line 'Nauuhaw ako.'"></td>
<td>

**Communication board**

Yes, No, Not sure and Wait are always on screen. Eight illustrated topics (pain, thirst, position, personal care, rest, feelings, questions, assistance) lead to ready phrases, so any phrase is two taps away. The message stays until someone clears it, and **Speak** is the one large action.

There is also a sentence builder (*I feel* + *pain* + *left shoulder*) and an ABC keyboard with Ñ and NG. Sentences are composed by fixed rules, never by AI.

</td>
</tr>
<tr>
<td><img src="docs/images/body.png" alt="Body tab: a continuous front-view figure with the patient's left shoulder highlighted on the viewer's right, labelled 'Patient's right' and 'Patient's left'; steps Where, What do you feel, Show my message; the caregiver summary 'The patient indicated pain in the left shoulder.'"></td>
<td>

**Body map**

Three steps: **where → what it feels like (optional) → show my message.** The figure is labelled in the **patient's own** left and right. Every paired region is regression-tested in front and back views. Zoom, a grouped list and named chips with Undo help with small regions.

The caregiver summary states only what was selected: no diagnosis, severity or urgency. A 0–10 number is optional and patient-reported.

<p><img src="docs/images/body-front.png" width="48%" alt="Front view: the patient's left shoulder highlighted on the viewer's right."> <img src="docs/images/body-back.png" width="48%" alt="Back view: the same left shoulder now on the viewer's left."></p>

</td>
</tr>
<tr>
<td><img src="docs/images/conversation.png" alt="Conversation: the caregiver asks 'Are you comfortable?' with the Filipino line 'Komportable ka ba?'; the patient answered 'No' and is asked 'You chose: No. Is that right?' with 'Yes, that's right' and 'No, choose again'."></td>
<td>

**Caregiver–patient conversation**

The caregiver picks or types a short question, which can be read aloud. The patient answers Yes, No, Not sure, Wait, Please repeat or Let me clarify, **then confirms that the answer is what they meant**. Questions from the built-in list are shown in both languages.

</td>
</tr>
<tr>
<td><img src="docs/images/mode-simple.png" alt="Simple mode on a landscape tablet: six large tiles in a 3 by 2 grid: Yes, No, Wait, I am in pain, I am thirsty, I need assistance."></td>
<td>

**Modes that adapt to the person**

**Full board**, **Simple** (six large choices, including Wait) or **Yes/No** (four very large answers), plus *Large display*, *single-switch scanning* (Space/Enter), *Confirm each choice* and *Read aloud*. The mode is chosen on a screen meant to be shown to the patient. Kinig never assigns a mode from a diagnosis.

<img src="docs/images/modes.png" width="100%" alt="Mode screen titled 'How do you want to communicate?' with Board cards and Adaptation cards.">

</td>
</tr>
<tr>
<td><img src="docs/images/passport.png" alt="Communication passport card 'How I communicate / Paano ako nakikipag-usap' listing preferred language, how I prefer to communicate, what helps me understand, and what gives me enough time."></td>
<td>

**Communication passport**

An optional "How I communicate" card for the next nurse on shift: preferred language and methods, what helps the patient understand, and whether they need extra time. Display settings are shown separately. It is held in memory for the session only, can be shown full-screen or printed after a privacy reminder, and holds no name, ID or diagnosis.

</td>
</tr>
<tr>
<td><img src="docs/images/print.png" alt="Printable bilingual A4 communication board with quick answers, all topics and phrases, an alphabet row and a 0 to 10 row."></td>
<td>

**Printable board**

`/print` gives a bilingual A4 board with every phrase, the alphabet and a 0–10 row. It is the fallback when there is no device, no power or no network.

</td>
</tr>
<tr>
<td><img src="docs/images/offline.png" alt="The app header showing 'Offline. Kinig still works.' while the message 'I am in pain.' is displayed with its Filipino line."></td>
<td>

**Works offline**

After the first visit, a versioned service worker serves the app with no connection. This is verified by an automated test that cuts the network, reloads and communicates. Speech offline depends on the device's voices.

</td>
</tr>
</table>

<p align="center"><img src="docs/images/phone.png" width="260" alt="Kinig on a phone: message 'Yes.' with 'Oo.' below, quick answers and illustrated topics."> &nbsp; <img src="docs/images/mode-yesno.png" width="520" alt="Yes/No mode on a tablet: four very large answers, Yes, No, Not sure, Wait."></p>

---

## Kinig Loop

Most boards stop once the patient points. Kinig Loop carries on until the caregiver has checked what the patient meant. It is **optional**: a quick "I am thirsty" still shows at once.

```mermaid
flowchart TD
    A["Patient expresses a need<br/><i>phrase, body map, builder or typing</i>"] --> B["Caregiver checks understanding<br/><i>says back, and can type, what they understood</i>"]
    B --> C{"Patient responds"}
    C -- "Yes" --> D["Understanding confirmed<br/>by the patient"]
    C -- "No · Not sure · Let me clarify" --> E["Patient adds words<br/><i>original message is kept unchanged</i>"]
    E --> B
    C -- "Please repeat" --> B
    C -- "Wait" --> W["Nothing is assumed<br/>until 'I'm ready'"]
    W --> B
```

<table>
<tr>
<td width="50%"><img src="docs/images/loop-check.png" alt="Loop checking: the caregiver's understanding 'Masakit ang kanang balikat mo' (right shoulder) is shown separately from the patient's message about the left shoulder."></td>
<td width="50%"><img src="docs/images/loop-confirmed.png" alt="Loop confirmed: the original message with an added clarification 'Nahihilo ako.', the English line 'I feel pain in my left shoulder. I feel dizzy.', and the state 'Understanding confirmed by the patient' with its limits."></td>
</tr>
<tr>
<td><sub>The caregiver's interpretation is shown <b>beside</b> the patient's words, never instead of them.</sub></td>
<td><sub>The patient corrects and adds "I feel dizzy." The original stays, the addition is labelled, and the English line updates.</sub></td>
</tr>
</table>

| A confirmed Loop means | It does **not** mean |
|---|---|
| The patient agreed that the caregiver understood the message. | Consent to any procedure or treatment. |
| | That care was given or the need was met. |
| | A clinical finding or verified assessment. |

There are no timers. Silence, inactivity or "Wait" never count as an answer, and acknowledging a message ("I see your message") is recorded separately from understanding it. Kinig Loop is *inspired by* teach-back and communication repair [[13]](#ref-13) [[14]](#ref-14). It is **not** a validated teach-back implementation.

---

## Review of related literature

The full review, with methods, verification levels and limitations, is on the `/research` page of the app, in [docs/RESEARCH.md](docs/RESEARCH.md), and in the 18-feature [evidence matrix](docs/EVIDENCE_MATRIX.md). Every source was checked directly; the verification level is shown for each.

**Evidence labels:** **Direct**: studies of communication aids for non-speaking hospital patients. **Indirect**: transferable evidence from other settings or populations. **Guidance / standard**: professional or technical authority. **Hypothesis**: Kinig's own design bet, not yet tested.

| Kinig feature | What the sources support | How Kinig applies it | Evidence |
|---|---|---|---|
| Picture and phrase boards | Boards may ease communication and reduce anxiety in ventilated patients [[4]](#ref-4); low-tech AAC was found helpful and mixed boards (pictures, words, letters) preferred [[2]](#ref-2); overall certainty very low to low [[1]](#ref-1). | Illustrated topics + phrases + letters, two taps to any phrase. | Direct, low certainty |
| Training and uptake | Board use rose after training and then declined, and nurses asked for larger font and fewer options [[7]](#ref-7); SPEACS improved pain communication with training **plus** devices and speech-language pathology [[5]](#ref-5). | Large type, Simple and Yes/No modes, a printable board for training. | Direct (multi-component, not software alone) |
| Local language | Professional interpreters are associated with better communication than ad hoc interpreting [[16]](#ref-16); a communication board in a local language was rated acceptable by patients and nurses in Sri Lanka [[3]](#ref-3). | Curated Filipino–English phrase pairs shown together, with no machine translation. | Indirect: **not** equivalent to interpretation |
| Body map | Touch-screen pain drawings agreed well with paper in outpatients [[11]](#ref-11); digitised body maps were reliable for examiners [[12]](#ref-12). | Front/back regions in the patient's own left and right, with a list alternative. | Indirect: does **not** validate Kinig's map or any diagnosis |
| Kinig Loop | Teach-back (asking someone to say back what they understood) was effective in 19 of 20 studies [[13]](#ref-13); recommended by AHRQ [[14]](#ref-14). | The caregiver says back what they understood; the patient confirms or clarifies. | Indirect + guidance; Loop itself is a hypothesis |
| Alternative access | Access method changes communication success in ventilated patients [[8]](#ref-8); AAC practice covers symbols, alternative access and communication partners [[10]](#ref-10). | Single-switch scanning, assisted confirmation, adaptable modes. | Direct (other interface) + guidance |
| Communication passport | Hospital passports vary widely and need standardisation [[17]](#ref-17); established UK practice [[19]](#ref-19) [[20]](#ref-20). | Session-only "How I communicate" card. | Indirect (other populations) |
| Accessibility | WCAG 2.2 AA success criteria [[21]](#ref-21). | Automated axe scans on every screen; a 64 px product target for primary controls. | Standard; automated scans ≠ conformance |
| Speech | `localService` distinguishes on-device from remote synthesis [[22]](#ref-22). | On-device voices by default; online voices only by explicit opt-in. | Engineering / privacy rationale |
| Offline, session clearing | — | No clinical paper is attached; these follow from engineering and privacy reasoning. | Engineering / privacy rationale |

> [!NOTE]
> These studies support the **problem** and the **category** of communication aids. None of them evaluated Kinig. Kinig's benefits are hypotheses until tested with patients and staff.

<details>
<summary><b>References</b> (numbered as in the app's research page)</summary>

<a id="ref-1"></a>1. Rose, L., Sutt, A.-L., Amaral, A. C., Fergusson, D. A., Smith, O. M., & Dale, C. M. (2021). Interventions to enable communication for adult patients requiring an artificial airway with or without mechanical ventilator support. Cochrane Database of Systematic Reviews, CD013379. https://doi.org/10.1002/14651858.CD013379.pub2 · [source page](https://www.cochrane.org/evidence/CD013379_strategies-help-adults-breathing-tube-communicate) · *official page*<br>
<a id="ref-2"></a>2. Alodan, H. A., Sutt, A. L., Hill, R., Alsadhan, J., & Cross, J. L. (2025). Effectiveness, experience, and usability of low-technology augmentative and alternative communication in intensive care: A mixed-methods systematic review. Australian Critical Care, 38(1), 101061. https://doi.org/10.1016/j.aucc.2024.04.006 · [source page](https://pubmed.ncbi.nlm.nih.gov/38866691/) · *abstract-level*<br>
<a id="ref-3"></a>3. Kuruppu, N. R., Ranse, K., Tobiano, G., Abayadeera, A., & Chaboyer, W. (2025). Acceptability of implementing a communication board for mechanically ventilated patients in intensive care units: A cross-sectional substudy of the intervention arm of a pilot randomised controlled trial. Australian Critical Care, 38(3), 101153. https://doi.org/10.1016/j.aucc.2024.101153 · [source page](https://pubmed.ncbi.nlm.nih.gov/39817937/) · *abstract-level*<br>
<a id="ref-4"></a>4. Hosseini, S.-R., Valizad-Hasanloei, M.-A., & Feizi, A. (2018). The effect of using communication boards on ease of communication and anxiety in mechanically ventilated conscious patients admitted to intensive care units. Iranian Journal of Nursing and Midwifery Research, 23(5), 358-362. https://doi.org/10.4103/ijnmr.IJNMR_68_17 · [source page](https://pmc.ncbi.nlm.nih.gov/articles/PMC6111665/) · *abstract-level*<br>
<a id="ref-5"></a>5. Happ, M. B., Garrett, K. L., Tate, J. A., DiVirgilio, D., Houze, M. P., Demirci, J. R., George, E., & Sereika, S. M. (2014). Effect of a multi-level intervention on nurse-patient communication in the intensive care unit: Results of the SPEACS trial. Heart & Lung, 43(2), 89-98. https://doi.org/10.1016/j.hrtlng.2013.11.010 · [source page](https://pmc.ncbi.nlm.nih.gov/articles/PMC4053558/) · *full text*<br>
<a id="ref-6"></a>6. Dithole, K., Sibanda, S., Moleki, M. M., & Thupayagale-Tshweneagae, G. (2016). Exploring communication challenges between nurses and mechanically ventilated patients in the intensive care unit: A structured review. Worldviews on Evidence-Based Nursing, 13(3), 197-206. https://doi.org/10.1111/wvn.12146 · [source page](https://pubmed.ncbi.nlm.nih.gov/26860230/) · *abstract-level*<br>
<a id="ref-7"></a>7. Gropp, M., Johnson, E., Bornman, J., & Koul, R. (2019). Nurses' perspectives about communication with patients in an intensive care setting using a communication board: A pilot study. Health SA Gesondheid, 24, a1162. https://doi.org/10.4102/hsag.v24i0.1162 · [source page](https://pmc.ncbi.nlm.nih.gov/articles/PMC6917450/) · *full text*<br>
<a id="ref-8"></a>8. Szymkowicz, E., Bodet-Contentin, L., Marechal, Y., & Ehrmann, S. (2024). Comparison of communication interfaces for mechanically ventilated patients in intensive care. Intensive and Critical Care Nursing, 80, 103562. https://doi.org/10.1016/j.iccn.2023.103562 · [source page](https://pubmed.ncbi.nlm.nih.gov/37871352/) · *abstract-level*<br>
<a id="ref-9"></a>9. Mones, B. A. J. (2016). Nurse-patient communication experiences, preferences and satisfaction among post mechanically ventilated patients: A qualitative study [Unpublished master's thesis]. Central Philippine University. (Author and year from a search-engine snippet only; not verified.) https://repository.cpu.edu.ph/handle/20.500.12852/940 · ***not verified***<br>
<a id="ref-10"></a>10. American Speech-Language-Hearing Association. (n.d.). Augmentative and alternative communication [Practice Portal]. Retrieved December 27, 2026. https://www.asha.org/practice-portal/professional-issues/augmentative-and-alternative-communication/ · *official page*<br>
<a id="ref-11"></a>11. Boudreau, S. A., Badsberg, S., Christensen, S. W., & Egsgaard, L. L. (2016). Digital pain drawings: Assessing touch-screen technology and 3D body schemas. The Clinical Journal of Pain, 32(2), 139-145. https://doi.org/10.1097/AJP.0000000000000230 · [source page](https://pubmed.ncbi.nlm.nih.gov/25756558/) · *abstract-level*<br>
<a id="ref-12"></a>12. Caseiro, M., Woznowski-Vu, A., De Oliveira, A. S., Reis, F. J. J., & Wideman, T. H. (2019). From paper to digitalized body map: A reliability study of the pain area. Pain Practice, 19(6), 602-608. https://doi.org/10.1111/papr.12780 · [source page](https://pubmed.ncbi.nlm.nih.gov/30884135/) · *abstract-level*<br>
<a id="ref-13"></a>13. Talevski, J., Wong Shee, A., Rasmussen, B., Kemp, G., & Beauchamp, A. (2020). Teach-back: A systematic review of implementation and impacts. PLoS ONE, 15(4), e0231350. https://doi.org/10.1371/journal.pone.0231350 · [source page](https://pmc.ncbi.nlm.nih.gov/articles/PMC7156054/) · *full text*<br>
<a id="ref-14"></a>14. Agency for Healthcare Research and Quality. (2024). Use the teach-back method: Tool 5. In Health literacy universal precautions toolkit. Content last reviewed April 2024. https://www.ahrq.gov/health-literacy/improve/precautions/tool5.html · *official page*<br>
<a id="ref-16"></a>16. Karliner, L. S., Jacobs, E. A., Chen, A. H., & Mutha, S. (2007). Do professional interpreters improve clinical care for patients with limited English proficiency? A systematic review of the literature. Health Services Research, 42(2), 727-754. https://doi.org/10.1111/j.1475-6773.2006.00629.x · [source page](https://pubmed.ncbi.nlm.nih.gov/17362215/) · *abstract-level*<br>
<a id="ref-17"></a>17. Northway, R., Rees, S., Davies, M., & Williams, S. (2017). Hospital passports, patient safety and person-centred care: A review of documents currently used for people with intellectual disabilities in the UK. Journal of Clinical Nursing, 26(23-24), 5160-5168. https://doi.org/10.1111/jocn.14065 · [source page](https://pubmed.ncbi.nlm.nih.gov/28881074/) · *abstract-level*<br>
<a id="ref-19"></a>19. Alzheimer's Society. (n.d.). This is me (4th ed.). https://www.alzheimers.org.uk/get-support/publications-factsheets/this-is-me · *official page*<br>
<a id="ref-20"></a>20. NHS. (2025). Going into hospital: Learning disabilities. Page reviewed 24 September 2025. https://www.nhs.uk/conditions/learning-disabilities/going-into-hospital/ · *official page*<br>
<a id="ref-21"></a>21. World Wide Web Consortium. (2024). Web Content Accessibility Guidelines (WCAG) 2.2 [W3C Recommendation, 12 December 2024]. https://www.w3.org/TR/WCAG22/ · *official page*<br>
<a id="ref-22"></a>22. Web Platform Incubator Community Group. (2026). Web Speech API [Draft Community Group Report, 27 October 2026]. https://webaudio.github.io/web-speech-api/ · *official page*

The complete list of 31 references, including competitor sources, ISO 9186-1 and RA 10173, is in [docs/RESEARCH.md](docs/RESEARCH.md).

</details>

---

## Where Kinig fits

Good tools already exist, and several are free, more mature and better studied than Kinig. The table repeats only what their official pages, app listings or repositories state ([sources and access dates](docs/COMPETITIVE_ANALYSIS.md)). "Not stated" means not stated publicly; it does **not** mean the feature is missing.

| | VidaTalk | Cboard | Communicare ICU | SCCM Patient Communicator | Printed board | **Kinig** |
|---|---|---|---|---|---|---|
| Access | Hospital subscription | Web + Android, iOS, Windows | iPad app | iOS + Android app | Paper | Any modern browser, no install |
| Price (public) | $300–$1,800 / month | Free, open source | Free | Free | Printing cost | Free prototype |
| Filipino / Tagalog | Tagalog listed (45 languages) | Custom labels possible | Not listed (6 languages) | Not listed (18 languages) | Depends on board | Filipino + English (draft wording) |
| Both languages on screen at once | Not stated | Not stated | Not stated | "Two-way translation" stated | Possible | Yes, for curated phrases |
| Body communication | Pain locations | Not stated | Pain location, type, intensity | Body scale | Often | Front/back map, patient's left/right |
| Switch scanning | Not stated | Yes | Not stated | Not stated | Partner-assisted | Single switch via Space/Enter |
| Structured confirmation | Not stated | Not stated | Not stated | Not stated | Informal | Optional Kinig Loop |
| Offline | Not stated | Yes (Chrome) | Not stated | Not stated | Inherent | Yes, after the first visit |
| Data | "HIPAA-compliant" (vendor) | Optional cloud account | Usage data, not linked to identity | "No data collected" (label) | None | No backend; messages never stored |
| Clinical evidence | Registered RCT (NCT02921776) | Not reviewed | Expert app review only | Expert app review only | Low-certainty reviews | **None yet** |

**Where competitors are stronger:** VidaTalk has a registered trial, 45 languages and hospital deployment. Cboard has a large symbol library, extensive personalisation and mature switch support, and in our own scripted comparison its ARASAAC symbols looked clearer than Kinig's. Communicare and SCCM are free, established and installable apps.

**Kinig's bet:** a single workflow for a defined Philippine ward, combining fast bedside access, express-and-check, adaptable modes, curated Filipino shown beside English, and nothing to install or sign into. That combination is a hypothesis, not a proven advantage. In scripted tap counts, Kinig and Cboard were similar (thirst: 2 taps each; shoulder pain: Cboard 3 without a side, Kinig 4 with the patient's side) ([benchmarks](docs/BENCHMARKS.md)).

---

## Architecture

```mermaid
flowchart TB
    subgraph Device["Patient or ward device: browser"]
        direction TB
        UI["Next.js App Router · React · TypeScript<br/>/app · /print · /research · /"]
        COMP["Deterministic composition<br/>content.ts phrase pairs · compose.ts · loop.ts"]
        MEM["Session memory only<br/>message · Loop · answers · passport<br/><i>wiped by Clear session</i>"]
        PREF["localStorage<br/>display preferences only"]
        VOICE["Speech engine voice.ts<br/>1. bundled recording of exact phrase<br/>2. on-device voice<br/>3. text only + notice"]
        SW["Service worker<br/>versioned app-shell + voice-pack cache"]
        UI --> COMP --> MEM
        UI --> PREF
        MEM --> VOICE
    end
    HOST["Static hosting<br/>pages · assets · voice manifest"] -- "GET only" --> SW --> UI
    VOICE -. "only if the caregiver turns on<br/>'Allow online voices'" .-> TTS["Browser's online speech provider"]
```

- **Next.js 16 + TypeScript, no backend.** There are no API routes, no database, no accounts and no analytics. The app is static pages and client code.
- **Communication** comes from curated `{ en, fil }` phrase pairs and fixed composition rules. No language model writes or rewrites a patient's words.
- **Patient information is session-only.** Messages, Loop state, answers and the passport live in memory and are wiped by Clear session or by closing the page. Only display preferences (language, mode, text size…) are kept, in `localStorage`.
- **Offline:** the service worker caches the app shell, build assets and any voice-pack audio, versioned per build. URLs contain phrase ids, never patient text.
- **Speech:** exact bundled recording first, then an on-device voice, otherwise the large text stays with a clear notice. Nothing autoplays, and speech never overlaps.

> [!WARNING]
> **Online speech.** Some browsers offer Filipino only as an *online* voice (on the development laptop, Microsoft Edge's "Blessica Online"). Using one sends the spoken text to the browser's speech provider. Kinig therefore keeps online voices **off by default**. A caregiver can turn them on in settings, after an explanation.

Details: [ARCHITECTURE.md](docs/ARCHITECTURE.md) · [VOICE_ARCHITECTURE.md](docs/VOICE_ARCHITECTURE.md) · [SAFETY.md](docs/SAFETY.md)

---

## Validation and transparency

**Automated software verification** (latest run, production build, one test worker; raw output in [`evidence/v2.1/test-results/`](evidence/v2.1/test-results)):

| Check | Result |
|---|---|
| TypeScript, lint, production build | Pass |
| Unit tests (composition, Loop, preferences, language consistency, left/right mapping, voice selection, recording matching) | **38 / 38** |
| Browser tests: desktop Chrome + Pixel 7 emulation, axe WCAG 2.2 AA scans, offline, privacy and network checks, 320–1920 px layouts | **161 passed, 0 failed, 13 skipped** (single-viewport tests run once under the desktop project) |

Automated tests show the software behaves as designed. **They are not clinical or usability validation.**

| Not yet done or available | Status |
|---|---|
| Testing with patients, nurses or clinicians | **None.** No clinical validation. |
| Filipino voice pack | **0 / 157 recordings.** The architecture is built; it needs licensed recordings or TTS credentials plus a terms review ([details](docs/VOICE_ARCHITECTURE.md)). On the development laptop, Chrome has no Filipino voice and Edge offers only online ones. |
| Filipino wording | First draft; needs native-speaker and clinical review. |
| Pictograms | Original and untested for comprehension. |
| Devices and browsers | Chromium only. Safari, Firefox, real phones and tablets, and physical switches are not tested. |
| Manual accessibility | No manual screen-reader or keyboard audit yet. |
| Landing motion on slow phones | On a 4× CPU-throttled profile, scrolling right after the opening drops more frames than with motion off ([measurements](docs/MOTION_AND_PERFORMANCE.md)). |

More: [VALIDATION.md](docs/VALIDATION.md) · [CRITICAL_PRODUCT_REVIEW.md](docs/CRITICAL_PRODUCT_REVIEW.md) (41 bedside scenarios) · [ACCESSIBILITY.md](docs/ACCESSIBILITY.md)

---

## Getting started

Requires Node.js 22.6 or newer (the voice-pack script imports TypeScript directly).

```bash
npm install
npm run dev            # http://localhost:3201  (service worker disabled)
npm run build
npm run start          # http://localhost:3200  (production, offline-capable)
```

```bash
npm run typecheck && npm run lint && npm test      # static checks + unit tests
npx playwright install chromium                     # once
npm run test:e2e                                    # browser tests, one worker
node scripts/voice-pack.mjs                         # rebuild public/voice/manifest.json
```

No environment variables or API keys are required.

<details>
<summary><b>Documentation index</b></summary>

| Topic | Document |
|---|---|
| Research review and references | [RESEARCH.md](docs/RESEARCH.md) · [EVIDENCE_MATRIX.md](docs/EVIDENCE_MATRIX.md) |
| Product, positioning, business hypotheses | [PRODUCT.md](docs/PRODUCT.md) · [COMPETITIVE_ANALYSIS.md](docs/COMPETITIVE_ANALYSIS.md) |
| Safety and privacy boundaries | [SAFETY.md](docs/SAFETY.md) |
| Accessibility | [ACCESSIBILITY.md](docs/ACCESSIBILITY.md) |
| Architecture, voice, performance | [ARCHITECTURE.md](docs/ARCHITECTURE.md) · [VOICE_ARCHITECTURE.md](docs/VOICE_ARCHITECTURE.md) · [MOTION_AND_PERFORMANCE.md](docs/MOTION_AND_PERFORMANCE.md) |
| Validation, benchmarks, risk review | [VALIDATION.md](docs/VALIDATION.md) · [BENCHMARKS.md](docs/BENCHMARKS.md) · [CRITICAL_PRODUCT_REVIEW.md](docs/CRITICAL_PRODUCT_REVIEW.md) |
| Design and assets | [BRAND.md](docs/BRAND.md) · [ASSET_PROVENANCE.md](docs/ASSET_PROVENANCE.md) · [V2_SPEC.md](docs/V2_SPEC.md) |
| Pitch, demo script, judge questions | [DEMO.md](docs/DEMO.md) · [JUDGE_QA.md](docs/JUDGE_QA.md) |

</details>

---

## Roadmap

Proposed milestones. None of these has started.

1. **Offline Filipino voice recordings:** record the 157 curated phrases with a consenting native speaker (with a redistribution release), or generate them with a licensed TTS after a terms review, then cache them offline.
2. **Native-speaker and clinician review:** Filipino-speaking nurses, a speech-language pathologist and native speakers review every phrase, left/right term and recording.
3. **Pictogram comprehension testing:** open-response naming test with Filipino adults, using the ISO 9186-1 method and a threshold set in advance.
4. **Accessibility testing with real users:** people who use switches, screen readers and low-vision settings, plus manual keyboard and screen-reader audits.
5. **Simulation study:** nurses and volunteers do the nine benchmark tasks with Kinig, a printed board and one competitor, measuring **time to communicate, interactions, completion, selection errors and caregiver interpretation accuracy**.
6. **Supervised hospital pilot:** only with ethics approval, informed consent adapted for non-speaking participants, DPO review under RA 10173, and the nurse call in place ([plan](docs/VALIDATION.md)).

---

<div align="center">
<sub>Kinig · <i>makinig</i>, "to listen". A hackathon research prototype; all examples are fictional.<br>
No licence has been chosen yet, so no reuse rights are granted. Asset sources: <a href="docs/ASSET_PROVENANCE.md">ASSET_PROVENANCE.md</a>.</sub>
</div>
