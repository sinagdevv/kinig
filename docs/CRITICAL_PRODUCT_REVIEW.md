# Kinig: Critical product review

A developer-led desk review of realistic bedside situations. It is **not** a usability study. No patient, nurse or clinician took part. Each row is a plausible failure we designed for (or could not), to be checked in supervised testing ([VALIDATION.md](VALIDATION.md)).

**Severity:** **High**: could lead to an unmet need, a misunderstanding about the body, or a privacy breach. **Medium**: slows or blocks communication, with a workaround. **Low**: friction.
**Status:** **Done**: implemented and covered by an automated test. **Partial**: a mitigation exists, with a known gap. **Open**: not addressed.

## Scenarios

| # | Scenario | Potential failure | Sev. | Mitigation | Status | Remaining limitation |
|---|---|---|---|---|---|---|
| 1 | Weak grip after a long ICU stay | Cannot press small controls | High | Main choices ≥ 64 px (tested). Simple (6) and Yes/No (4 tiles ≥ 150 px) modes. Large display. | Done | Body-map limbs are about 40 px on phones. The list view is the alternative. |
| 2 | Tremor causes a wrong tap | A wrong message is shown | High | Message stays visible and can be cleared. Assisted selection asks "Is this what you want to say?". Kinig Loop lets the patient reject. | Done | The confirm step adds a tap, and the confirm buttons can themselves be mis-hit. |
| 3 | Patient can only use one hand | Controls sit on the wrong side | Medium | Left/right layout for the message buttons. Single-column layouts on phones. | Partial | The board layout itself does not mirror. Untested with one-handed users. |
| 4 | Reduced fine motor control; cannot touch at all | Cannot use the touchscreen | High | Single-switch scanning (Space/Enter), pausable, with adjustable speed. Assisted confirm. Printed board for partner-assisted pointing. | Partial | No physical switch tested. Scanning is linear (slow on the full board). No eye or head tracking. |
| 5 | Low vision | Cannot read text | High | Text up to 150%, high contrast, Large display, full-screen Show large, speech output. | Partial | Not tested with low-vision users or screen magnifiers. |
| 6 | Low literacy | Cannot read phrases | High | Pictograms on all topics and quick answers. Yes/No mode. Caregiver reads aloud. Speech output. | Partial | Phrase lists inside topics are text-only. Original pictograms are untested for recognisability. |
| 7 | Patient fatigues after two or three choices | Gives up mid-message | High | Any phrase in two taps. Quick answers always visible. No timeouts. The message persists. Loop "Wait". | Done | Long sentences in the builder still take 3–4 taps. |
| 8 | Accidental selection while resting a hand on the screen | Unintended message | Medium | Persistent message plus Clear. Optional assisted confirm. | Partial | No dwell or "ignore repeated touches" setting. |
| 9 | Patient cannot remember navigation after sedation | Gets lost in menus | Medium | Three tabs only. Topics have one level. "All topics" back button. Simple/Yes-No modes remove navigation. | Done | Not tested with delirium or post-sedation patients. |
| 10 | Patient speaks Filipino; nurse documents in English | Each reads a different language | High | Bilingual bridge: patient line in Filipino, caregiver line in English, from curated pairs (tested). | Done | The Filipino wording has not been reviewed by native speakers or clinicians. |
| 11 | Patient speaks Cebuano, Ilocano or another language | Neither language fits | High | Pictograms and Yes/No work without much text. The printed board is bilingual. | Open | Only English and Filipino are available. |
| 12 | Patient types a message in Taglish | Caregiver expects a translation | Medium | Typed text is shown exactly, marked "No verified translation". It is never machine-translated (tested). | Done | Caregiver must read the patient's own words. |
| 13 | Device has no Filipino voice | Speech silently fails or mispronounces | Medium | Missing voice detected and reported. Never reads Filipino with an English voice (tested with a stub). | Done | Real-device voice coverage not surveyed. |
| 14 | No speech support at all (some browsers) | Patient thinks they were heard | Medium | "Speech is not available… show the text instead." The status appears only after a real start/end. | Done | — |
| 15 | Hospital Wi-Fi drops | App fails mid-conversation | High | Offline service worker after the first visit (tested). Offline indicator. Printed board. | Done | The very first load needs a network. Offline speech is untested. |
| 16 | Shared ward tablet moves to the next patient | Previous patient's words remain | High | Clear session wipes the message, Loop, body selection, conversation log and passport (tested). Nothing is in storage. | Done | Relies on staff pressing Clear. No auto-clear. Closing the tab also clears. |
| 17 | Visitor reads the screen | Privacy exposure | Medium | Messages are shown only while needed. Clear is one tap. No history beyond this session's conversation answers. | Partial | The screen is visible by design. Ward policy is needed. |
| 18 | Patient nods "yes" ambiguously to a spoken question | Misread gesture | High | Conversation: patient taps an answer, then confirms it. Loop: caregiver says back, and the patient confirms or clarifies. | Done | The patient's own confirmation may be unreliable (see 19). |
| 19 | Patient answers "yes" to everything (acquiescence, confusion) | False confirmation | High | Confirmed means the patient agreed, not that the message was verified. Stated on screen. Clinicians retain judgement. | Partial | Kinig cannot detect unreliable responses. A professional assessment is needed. |
| 20 | Caregiver is interrupted mid-check | The check is left half-done or misremembered | Medium | Loop state persists and is visibly labelled. Nothing times out. | Done | No reminder that a check is still open. |
| 21 | Caregiver misreads "left" from their own viewpoint | Wrong side treated or examined | High | V2: arrows plus "← Patient's right / Patient's left →" labels, a "Front view / Back view" title, back-view hair and spine landmarks, named selection chips, and words in sentence, summary and Filipino line. Every paired region is regression-tested in both views. The Loop walkthrough shows a left/right correction. | Done | Not yet tested with real nurses. Mirrored-view confusion remains a known risk. |
| 22 | Patient expresses breathing difficulty | Delay in getting help | High | Message flagged. "Show this to staff now. Kinig does not alert anyone. Use the nurse call button." | Partial | **Kinig cannot summon help.** The nurse call remains essential. |
| 23 | Staff treat "Confirmed" as consent for a procedure | Misuse of the record | High | Loop and conversation say confirmation is not consent, not care given, not a clinical finding. Nothing is stored as a record. | Done | Training is needed during a pilot. |
| 24 | "I am thirsty" read as an instruction to give water | Fluids given against restrictions | High | Phrases express needs. "Am I allowed to drink?" is offered. No instructions to staff. Unit test on thirst phrases. | Done | Staff judgement remains the safeguard. |
| 25 | Patient wants to add detail after being misunderstood | Has to start over and gives up | Medium | Loop "Let me clarify": additions are appended. The original is kept (tested). | Done | Clarifications cannot be removed one by one, only the whole message. |
| 26 | Patient says "Wait" and the nurse walks away | Need goes unmet | Medium | "Patient asked to wait" stays on screen. Nothing is assumed. | Partial | Kinig cannot bring the nurse back. |
| 27 | Night: bright screen disturbs the patient | Discomfort, sleep | Low | Reduced motion. | Open | No dark/night mode yet. |
| 28 | Patient must pause scanning to rest | Scanning keeps selecting | Medium | Esc pauses. "Pause" is a scanned item. Space resumes. Stop button (tested). | Done | A pause needs a switch press or a caregiver. |
| 29 | Caregiver needs a different mode quickly | Settings too deep | Medium | "Mode" in the header shows Board and Adaptation cards that the patient can also see and choose from. | Done | — |
| 30 | Mode chosen for the patient without asking | Loss of autonomy | Medium | Mode screen says "Show this to the patient and let them choose". Never inferred from a diagnosis. | Partial | Depends on staff behaviour. |
| 31 | Passport filled in, then the device is given to the next patient | Preferences leak | High | Passport is held in memory only and wiped by Clear session (tested). | Done | Same dependency as 16. |
| 32 | Hospital wants the passport saved between shifts | Lost at refresh | Low | Printable card. | Open | There is no secure persistence by design. A hospital deployment would need a reviewed storage model. |
| 33 | Phone screen too small for body map | Wrong region | Medium | V2: Upper/Lower zoom, grouped list with full-width buttons, named chips with remove and Undo. | Partial | Zoom gains only about 1.2× on width-limited phones. The list is the dependable path there. |
| 34 | Tablet in landscape on an overbed table | Message hidden or layout broken | Medium | Landscape layouts tested at 1024×768 and 1194×834. The message stays in the upper half. | Done | Not tested on physical tablets. |
| 35 | Infection control: shared screen touched by many | Contamination | Medium | Printed board can be laminated or disposed of. | Open | Device cleaning is outside the software's scope. |

### V2 additions

| # | Scenario | Potential failure | Sev. | Mitigation | Status | Remaining limitation |
|---|---|---|---|---|---|---|
| 36 | Device only has a cloud voice for Filipino | Patient's words sent to a third party without anyone deciding | High | Online voices are off by default. A clear notice is shown and nothing is spoken (tested). | Done | Caregivers may switch the setting on without reading the explanation. |
| 37 | Caregiver types their own interpretation into the Loop | It is mistaken for the patient's words | Medium | Shown as a quoted question, separate from the message, never merged (tested). | Done | — |
| 38 | Visitor plays with the landing demos, then opens the app | Demo message or settings leak into real use | Medium | Isolated demo providers (tested). | Done | — |
| 39 | Nurse needs to clear the tablet fast | Clear session now takes 2 taps (Caregiver → Clear) | Low | The Caregiver panel is always one tap away in the header. | Partial | One tap slower than V1.1, measured in BENCHMARKS.md. |
| 40 | Patient picks "Not sure" or "Something else" for a sensation | Caregiver over-interprets | Medium | Sentence and summary state exactly that ("not sure what"; "a sensation not on the list"). | Done | — |
| 41 | New pictograms are misread | Wrong message | High | Every pictogram has a text label. Comprehension test proposed (ISO 9186-1 method). | Open | Untested. |

## Who Kinig may not suit

- Patients who are not awake enough, are heavily sedated, or have delirium affecting choice-making.
- Patients without reliable voluntary movement who need eye-gaze or BCI systems.
- Patients whose language is neither English nor Filipino and who cannot use pictures.
- Patients for whom a screen is distressing, or who prefer paper, gestures or a speech-language pathologist's tailored system.
- Children. Content and validation target adults.
- Any situation needing urgent clinical response: use the nurse call and emergency procedures.

Choosing an appropriate communication method is a professional assessment (nursing, speech-language pathology). Kinig does not replace it.
