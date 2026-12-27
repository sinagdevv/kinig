# Kinig: Research Review

Version 2. Sources accessed 2026-12-27 to 2026-12-28 (Asia/Manila). Numbers in brackets, such as [1], refer to the reference list in section 9. The same list and the feature-by-feature evidence table are in [EVIDENCE_MATRIX.md](EVIDENCE_MATRIX.md) and in machine-readable form in `src/lib/research.ts`.

**No study has evaluated Kinig.** Kinig has no clinical, usability or effectiveness data. Everything below concerns communication aids, communication practices or standards in general. None of it shows that Kinig works.

---

## 1. Clinical problem

Some adult hospital patients are awake but cannot speak: because of an endotracheal tube, a tracheostomy, the period after surgery, or some neurological conditions. They often cannot tell staff about pain, thirst, fear or simple preferences. The ICU literature describes this barrier as common and distressing, with communication falling back on gestures, mouthing, nodding and head shaking, and with nurses initiating most exchanges [1, 2, 6]. Pain communication in particular often fails [5]. A Philippine thesis appears to report the same pattern locally, but it could not be read [9].

Kinig is an offline-capable web app for this situation. It provides an illustrated phrase board, a pictogram sentence builder and keyboard, a body map with optional 0 to 10 intensity, speech output, a caregiver conversation screen, the Kinig Loop (caregiver says back what they understood; patient confirms, rejects or clarifies), adaptive board modes, single-switch scanning, an English and Filipino bilingual display, a session-only communication passport, a printable board and a Clear session control for shared devices. It does not diagnose, does not replace nurse call, uses no AI, has no backend and stores no patient data.

## 2. Methodology and scope

**Question.** What evidence and guidance bear on each Kinig feature, and what does that evidence not show?

**Search and selection.** Targeted, not systematic. Sources were identified from the earlier Kinig research notes, from reference lists of the Cochrane [1] and mixed-methods [2] reviews, and from focused web searches on: communication aids for ventilated adults; acceptability in resource-limited ICUs; pain drawings and body maps; teach-back; professional interpreters; hospital and communication passports; AAC access methods; web accessibility and speech synthesis standards; symbol comprehension testing; symbol licensing. Inclusion: directly about non-speaking adult inpatients, or clearly transferable to a specific Kinig feature, or an official standard, guideline or product page needed to describe a feature. No date limit. English-language sources only. No formal quality appraisal tool was applied.

**Verification.** Every source was opened at its permanent URL. PubMed pages showed a cookie wall, so PubMed records were verified through NCBI E-utilities (efetch abstracts, esummary metadata for volume, issue, pages and DOI). AHRQ pages returned HTTP 403 to the web-fetch tool and were then loaded directly with a browser user agent. Each reference carries one label:

| Label | Meaning |
|---|---|
| Full text | The article body was read (at least methods and results). |
| Abstract-level | Only the abstract, registry record or standard preview was read. |
| Official page | A publisher, agency, standards body or vendor page was read. |
| Not verified | The page could not be loaded, or key details came only from search results. |

**What was not done.** No systematic database search, no risk-of-bias assessment, no data extraction from full texts beyond what is stated, and no reading of posted trial results (NCT02921776 [27]).

## 3. Review of related literature

### 3.1 Effectiveness of communication aids in the ICU

The Cochrane review by Rose et al. [1] included 11 studies with 1,931 ICU participants and compared communication boards or apps and voice-enabling aids with routine practice. The current Cochrane summary page describes the effects of boards on satisfaction and of early voice-enabling aids on phonation as uncertain (very low certainty), and voice-enabling aids as having little or no effect on ICU length of stay (low certainty). The authors conclude there is "insufficient information to guide practice as to which communication aid is more appropriate and when to use them."

Alodan et al. [2] reviewed 32 studies (mixed methods, PRISMA, PROSPERO CRD42022331566) and concluded that low-tech AAC improved satisfaction, facilitated communication and met patients' needs. Boards with pictures, words and letters were preferred but used less than unaided strategies because of patient condition, tool availability and staff attitudes. They recommend boards that are user-friendly, tailored, include pen and paper, and are introduced before planned surgery.

Single studies point in the same direction but are small. In Iran, a quasi-experimental study of 30 ventilated adults [4] reported better ease-of-communication scores and lower anxiety with a board. In Sri Lanka, 30 patients and 50 nurses in a pilot RCT's intervention arm rated a translated board as acceptable on all constructs except burden [3]. In Belgium, a randomised crossover of 44 ventilated patients [8] found an eye-tracking device produced more messages, a higher success rate (100% vs 80%) and higher satisfaction than a conventional board, showing that the access method affects results.

### 3.2 Implementation, training and uptake

Tools alone are not enough. The SPEACS trial [5] (89 patients, 30 nurses, two ICUs, sequential cohorts) combined nurse communication-skills training, AAC devices and speech-language pathologist consultation. Successful pain communication was higher in both intervention phases (ORs 3.87 and 4.18), and patients in the full-intervention phase rated communication difficulty high less often (10.7% vs 26.7%), but gains in communication acts appeared in only one unit. A structured review [6] identified five influences on ICU communication: consciousness, the nature of interactions, methods, staff skills and perceptions, and the physical environment. In a South African pilot [7], board use rose after training then declined, and nurses asked for larger font and fewer word options. ASHA guidance [10] recommends screening for AAC needs in acute and fluctuating impairments and training communication partners in active listening, wait time and open questions.

### 3.3 Access methods and alternative input

ASHA [10] distinguishes direct selection (touch, eye gaze, head pointer) from indirect selection or scanning, in which items are presented in sequence and the user signals when the target appears. The Belgian crossover [8] shows access method matters in the ICU. No study of switch scanning in acutely ill hospital patients was found in the time available; Kinig's scanning is supported by guidance and by WCAG keyboard operability [21], not by clinical trials.

### 3.4 Pain location and body maps

Boudreau et al. [11] found moderate to high consistency and high agreement between pain drawings on paper and on a tablet, and between 2D and 3D body schemas, in pain-free volunteers, people with chronic neck pain and pain-clinic patients. Caseiro et al. [12] found excellent reliability when examiners reproduced paper pain drawings digitally. Both concern free drawing by outpatients or examiners, not region selection by non-speaking inpatients, and neither assesses diagnostic accuracy.

### 3.5 Checking understanding

AHRQ defines teach-back as "a way of checking understanding by asking patients to state in their own words what they need to know or do about their health", warns that "Do you understand?" is not a teach-back question, and recommends clarifying and checking again when a misunderstanding appears [14]. The TeamSTEPPS tool [15] describes teach-back as evidence-based and notes its use by interpreters. Talevski et al. [13] found teach-back effective in 19 of 20 studies, with implementation poorly described. All of this concerns clinicians checking a speaking patient's understanding; the Kinig Loop reverses the direction and uses fixed responses.

### 3.6 Language access

Karliner et al. [16] reviewed 28 studies and found professional interpreters associated with better communication, utilisation, outcomes and satisfaction than ad hoc interpreters for patients with limited English proficiency. This supports language concordance as important. It does not show that fixed bilingual phrase pairs can substitute for interpretation. The Sri Lankan study [3] translated its board into Sinhala, which shows local-language boards are feasible in a comparable setting.

### 3.7 Communication and hospital passports

Communication passports and hospital passports are established practice for people with intellectual disability, dementia or long-term communication needs [18, 19, 20]. A review of 60 UK hospital passports [17] found wide variation in terminology, length and format, with some omitting key information, and called for standardisation. The evidence is descriptive and comes from other populations.

### 3.8 Accessibility, speech output and symbols

WCAG 2.2 [21] provides testable success criteria for contrast, resize, keyboard operation, timing, motion, target size, language of parts and error prevention. The Web Speech API [22], a Community Group draft rather than a W3C Standard, defines speechSynthesis, getVoices() and the localService flag that distinguishes local from remote voices; it guarantees no particular language. ISO 9186-1:2014 [23] specifies a comprehension test for graphical symbols (respondents are asked "What do you think this symbol means?" and each variant is scored by percentage correct). Kinig's pictograms have not undergone any such test. ARASAAC symbols [24] are a widely used alternative, but the terms available indicate a CC BY-NC-SA licence that excludes commercial use.

## 4. Existing systems

Mature tools exist and are stronger than Kinig in several areas: VidaTalk (45 languages including Tagalog, paid hospital plans, a completed randomised trial registration) [27, 28]; Communicare ICU (free, iPad) [30]; SCCM Patient Communicator (free, iOS and Android, two-way translation in 18 languages) [31]; Cboard (free, open source, web, offline, switch scanning) [29]; and printed boards [1, 2]. A bench review rated YoDoc most suitable for ICU use and Communicare the most user-friendly free app [26]. Full profiles, an evidence-labelled comparison and corrections are in [COMPETITIVE_ANALYSIS.md](COMPETITIVE_ANALYSIS.md).

## 5. Philippine context

- **Local evidence.** The only Philippine study found, a Central Philippine University master's thesis [9], could not be loaded (connection refused on every attempt). Search snippets attribute it to B. A. J. Mones (2016) and describe brief, nurse-initiated communication and patients' individual non-verbal styles. These details are unverified.
- **Comparable settings.** The closest verified analogue is the Sri Lankan acceptability study [3]: a translated board in two ICUs of one public hospital. It is transferable in spirit, not proof for Philippine wards.
- **Language.** Kinig covers English and Filipino only. Cebuano, Hiligaynon, Ilocano and other languages are not covered. VidaTalk lists Tagalog [28]; the other tools checked do not list Filipino [29, 30, 31]. The Filipino wording is a first draft without native-speaker clinical review.
- **Devices, connectivity and staffing.** Not researched. Offline use and the printable board are design responses to assumed constraints.
- **Data Privacy Act (RA 10173).** Per search results, health information is sensitive personal information [25]; the statute text could not be loaded. Kinig has no backend and stores no patient content, but makes no compliance claim. A deploying hospital needs its own Data Protection Officer review (shared tablets, screenshots, printed cards with handwriting).

## 6. Interpretation safeguards

1. **Communication-aid research does not prove Kinig works.** It concerns boards, devices and programmes in general. Kinig has not been tested.
2. **The Cochrane evidence is very low to low certainty** [1]. It cannot say which aid is best or when to use it. The more positive mixed-methods conclusion [2] should be read against it.
3. **SPEACS was a multi-component intervention, not standalone software** [5]. Its results reflect training, devices and speech-language pathologist support together.
4. **The Kinig Loop is inspired by communication checking and repair, but it is not a validated implementation of AHRQ teach-back** [13, 14, 15]. Teach-back has the clinician check a speaking patient's own-words explanation; the Loop reverses the direction and uses fixed replies.
5. **Interpreter research does not make curated phrase pairs equivalent to professional interpretation** [16]. Kinig's bilingual display is a convenience for fixed phrases, not interpretation.
6. **Pain-drawing studies do not validate Kinig's body map or any diagnostic accuracy in the ICU** [11, 12]. They used outpatients or examiners drawing freely.
7. **Passport research from other populations is indirect** [17, 18, 19, 20]. It does not show a session-only passport helps acutely ill adults.
8. **WCAG conformance cannot be established from automated scans** [21]. Kinig's accessibility checks so far are partial; a manual review with assistive technology is required before any conformance claim.
9. **Product pages are vendor statements** [28, 29, 30, 31]. "Not stated publicly" does not mean a feature is absent.

## 7. Limitations

- Targeted search in a short time; relevant studies may be missing, especially non-English and Asian literature.
- Eight PubMed sources were verified at abstract level only; results sections and risk of bias were not examined.
- The Philippine thesis [9], the ARASAAC pictogram terms page [24] and the RA 10173 text [25] could not be loaded.
- ISO 9186-1 was read only in its public preview [23]; its acceptance criteria were not verified.
- Most clinical evidence comes from ICU and mechanically ventilated patients; post-operative ward patients and people with neurological communication impairments were not specifically reviewed.
- The Cochrane summary wording was read on the access date; earlier Kinig notes paraphrased it as boards "may increase" satisfaction, whereas the current page describes the effect as uncertain. This document uses the current wording.

### Unvalidated assumptions

1. Conscious non-speaking patients can operate a touchscreen or switch well enough to use Kinig.
2. The selected phrases and categories cover the most frequent bedside needs in Philippine wards.
3. The pictograms are understood by Filipino patients and caregivers across age and literacy levels.
4. The Filipino translations are natural and clinically accurate.
5. Body-region selection with anatomical left and right is interpreted correctly by both patient and caregiver.
6. The Kinig Loop reduces misinterpretation more than it slows communication.
7. Hospitals have bedside devices and infection-control rules allow them.
8. Nurses have time to introduce the tool; uptake depends on training and staff factors [2, 7].
9. Offline capability and the printable board meet real connectivity and resource constraints.
10. Patients and staff will not mistake Kinig for an alert or nurse-call system.

## 8. Proposed clinical and usability evaluation

**Status: proposals only. No data has been collected. No results exist.**

### 8.1 Pilot usability study

- **Aim.** Assess whether Kinig is usable and understandable for communicating common needs, and identify accessibility barriers, before any clinical use.
- **Phase A (simulation, no patients).** Healthy adult volunteers and nurses do scripted tasks, for example "communicate pain in your right lower back", "ask for water", "say you are afraid", under simulated constraints: one-hand use, switch-only input, no speech.
- **Phase B (only after ethics approval).** A small observational pilot with consenting conscious non-speaking adults and their nurses at a partner hospital. Requires research ethics committee approval, consent procedures adapted for non-speaking participants, and DPO review under RA 10173.
- **Measures:**
  - time to communicate a need (task start to caregiver-confirmed understanding);
  - interactions (taps or switch activations) per message;
  - task completion rate;
  - incorrect selections (wrong item, wrong body region, wrong side);
  - caregiver interpretation agreement with the intended message (percentage agreement or Cohen's kappa);
  - patient-reported ease (simple rating adapted for non-speaking response);
  - accessibility barriers (reach, target size, fatigue, vision, scan speed);
  - comparison condition: the same tasks with a plain printed board, or with usual gestures;
  - with and without the Kinig Loop, to estimate its time cost and effect on agreement.
- **Data handling.** No identifiers in the app. Study data recorded separately under the protocol.
- **Out of scope.** Clinical outcomes such as length of stay, delirium or adverse events.

### 8.2 Pictogram comprehension test

- **Aim.** Estimate how well Filipino adults understand Kinig's pictograms before patient use, and compare them with alternatives.
- **Participants.** Filipino adults recruited outside clinical care (for example hospital visitors, older adults, nursing staff), stratified by age group and highest education level, in Filipino and English. Target at least 50 per condition; confirm with a statistician.
- **Materials.** For each referent (for example pain, thirst, toilet, cold, afraid, change position): (a) Kinig pictogram alone; (b) text label alone (Filipino and English); (c) another symbol set such as ARASAAC, used only if its licence permits research use. At most three variants per referent, following ISO 9186-1 [23].
- **Procedure.** Each participant sees one variant per referent, in random order, without the label. Task 1 (open naming, following the ISO 9186-1 principle): "What do you think this symbol means?" Task 2 (matching): choose the meaning from a list of four, including plausible distractors. Two blinded coders categorise open answers as correct, partly correct, wrong or no answer, and agreement between coders is reported.
- **Outcomes.** Percentage correct identification per referent and per condition, with 95% confidence intervals; response time for the matching task; common misreadings.
- **Decision rule.** Pre-specify an acceptance threshold before data collection. ISO 9186-1 leaves acceptance criteria to the relevant standards committee; the exact ISO thresholds were not verified for this document, so any threshold used should be justified in the protocol. Pictograms below the threshold are redesigned or replaced before the usability pilot.
- **Limitations.** Healthy adults in a calm setting will likely understand better than sedated or distressed patients; results set an upper bound.

## 9. References

Previous version identifiers (S1 to S22) map as follows: S1 = [1], S2 = [2], S3 = [5], S4 = [9], S5 = [7], S6 = [21], S7 and S12 = [28], S8 and S13 = [30], S9 and S17 = [29], S10 = [25], S11 = [24], S14 = [31], S15 = [27], S16 = [26], S18 = [13], S19 = [14], S20 = [18], S21 = [19], S22 = [20].

1. Rose, L., Sutt, A.-L., Amaral, A. C., Fergusson, D. A., Smith, O. M., & Dale, C. M. (2021). Interventions to enable communication for adult patients requiring an artificial airway with or without mechanical ventilator support. *Cochrane Database of Systematic Reviews*, CD013379. https://doi.org/10.1002/14651858.CD013379.pub2. Verification: official page (plain-language summary).
2. Alodan, H. A., Sutt, A. L., Hill, R., Alsadhan, J., & Cross, J. L. (2025). Effectiveness, experience, and usability of low-technology augmentative and alternative communication in intensive care: A mixed-methods systematic review. *Australian Critical Care, 38*(1), 101061. https://doi.org/10.1016/j.aucc.2024.04.006. Verification: abstract-level.
3. Kuruppu, N. R., Ranse, K., Tobiano, G., Abayadeera, A., & Chaboyer, W. (2025). Acceptability of implementing a communication board for mechanically ventilated patients in intensive care units: A cross-sectional substudy of the intervention arm of a pilot randomised controlled trial. *Australian Critical Care, 38*(3), 101153. https://doi.org/10.1016/j.aucc.2024.101153. Verification: abstract-level.
4. Hosseini, S.-R., Valizad-Hasanloei, M.-A., & Feizi, A. (2018). The effect of using communication boards on ease of communication and anxiety in mechanically ventilated conscious patients admitted to intensive care units. *Iranian Journal of Nursing and Midwifery Research, 23*(5), 358-362. https://doi.org/10.4103/ijnmr.IJNMR_68_17. Verification: abstract-level (methods read in PMC).
5. Happ, M. B., Garrett, K. L., Tate, J. A., DiVirgilio, D., Houze, M. P., Demirci, J. R., George, E., & Sereika, S. M. (2014). Effect of a multi-level intervention on nurse-patient communication in the intensive care unit: Results of the SPEACS trial. *Heart & Lung, 43*(2), 89-98. https://doi.org/10.1016/j.hrtlng.2013.11.010. Verification: full text.
6. Dithole, K., Sibanda, S., Moleki, M. M., & Thupayagale-Tshweneagae, G. (2016). Exploring communication challenges between nurses and mechanically ventilated patients in the intensive care unit: A structured review. *Worldviews on Evidence-Based Nursing, 13*(3), 197-206. https://doi.org/10.1111/wvn.12146. Verification: abstract-level.
7. Gropp, M., Johnson, E., Bornman, J., & Koul, R. (2019). Nurses' perspectives about communication with patients in an intensive care setting using a communication board: A pilot study. *Health SA Gesondheid, 24*, 1162. https://doi.org/10.4102/hsag.v24i0.1162. Verification: full text.
8. Szymkowicz, E., Bodet-Contentin, L., Marechal, Y., & Ehrmann, S. (2024). Comparison of communication interfaces for mechanically ventilated patients in intensive care. *Intensive and Critical Care Nursing, 80*, 103562. https://doi.org/10.1016/j.iccn.2023.103562. Verification: abstract-level.
9. Mones, B. A. J. (2016). *Nurse-patient communication experiences, preferences and satisfaction among post mechanically ventilated patients: A qualitative study* [Unpublished master's thesis]. Central Philippine University. https://repository.cpu.edu.ph/handle/20.500.12852/940. Verification: **not verified** (page refused connection; author, year and findings from search snippets only).
10. American Speech-Language-Hearing Association. (n.d.). *Augmentative and alternative communication* [Practice Portal]. Retrieved December 27, 2026, from https://www.asha.org/practice-portal/professional-issues/augmentative-and-alternative-communication/. Verification: official page.
11. Boudreau, S. A., Badsberg, S., Christensen, S. W., & Egsgaard, L. L. (2016). Digital pain drawings: Assessing touch-screen technology and 3D body schemas. *The Clinical Journal of Pain, 32*(2), 139-145. https://doi.org/10.1097/AJP.0000000000000230. Verification: abstract-level.
12. Caseiro, M., Woznowski-Vu, A., De Oliveira, A. S., Reis, F. J. J., & Wideman, T. H. (2019). From paper to digitalized body map: A reliability study of the pain area. *Pain Practice, 19*(6), 602-608. https://doi.org/10.1111/papr.12780. Verification: abstract-level.
13. Talevski, J., Wong Shee, A., Rasmussen, B., Kemp, G., & Beauchamp, A. (2020). Teach-back: A systematic review of implementation and impacts. *PLoS ONE, 15*(4), e0231350. https://doi.org/10.1371/journal.pone.0231350. Verification: full text (earlier check).
14. Agency for Healthcare Research and Quality. (2024). *Use the teach-back method: Tool 5*. Health Literacy Universal Precautions Toolkit. Content last reviewed April 2024. https://www.ahrq.gov/health-literacy/improve/precautions/tool5.html. Verification: official page.
15. Agency for Healthcare Research and Quality. (2023). *Tool: Teach-back*. TeamSTEPPS. Content last reviewed May 2023. https://www.ahrq.gov/teamstepps-program/curriculum/communication/tools/teachback.html. Verification: official page.
16. Karliner, L. S., Jacobs, E. A., Chen, A. H., & Mutha, S. (2007). Do professional interpreters improve clinical care for patients with limited English proficiency? A systematic review of the literature. *Health Services Research, 42*(2), 727-754. https://doi.org/10.1111/j.1475-6773.2006.00629.x. Verification: abstract-level.
17. Northway, R., Rees, S., Davies, M., & Williams, S. (2017). Hospital passports, patient safety and person-centred care: A review of documents currently used for people with intellectual disabilities in the UK. *Journal of Clinical Nursing, 26*(23-24), 5160-5168. https://doi.org/10.1111/jocn.14065. Verification: abstract-level.
18. Education Scotland. (2017). *Communication passports*. Last updated 9 November 2026. https://education.gov.scot/resources/communication-passports. Verification: official page (earlier check).
19. Alzheimer's Society. (n.d.). *This is me* (4th ed.). https://www.alzheimers.org.uk/get-support/publications-factsheets/this-is-me. Verification: official page (earlier check).
20. NHS. (2025). *Going into hospital: Learning disabilities*. Reviewed 24 September 2025. https://www.nhs.uk/conditions/learning-disabilities/going-into-hospital/. Verification: official page (earlier check).
21. World Wide Web Consortium. (2024). *Web Content Accessibility Guidelines (WCAG) 2.2* [W3C Recommendation, 12 December 2024]. https://www.w3.org/TR/WCAG22/. Verification: official page.
22. Web Platform Incubator Community Group. (2026). *Web Speech API* [Draft Community Group Report, 27 October 2026]. https://webaudio.github.io/web-speech-api/. Verification: official page.
23. International Organization for Standardization. (2014). *Graphical symbols: Test methods: Part 1. Method for testing comprehensibility* (ISO 9186-1:2014). https://www.iso.org/standard/59226.html. Verification: abstract-level (public preview only).
24. ARASAAC, Government of Aragon. (n.d.). *Terms of use*. https://arasaac.org/terms-of-use. Verification: **not verified** (pictogram terms page did not render; licence details from the ARASAAC Open Classroom terms page and ARASAAC-hosted materials).
25. Republic of the Philippines. (2012). *Republic Act No. 10173: Data Privacy Act of 2012*. https://www.privacy.gov.ph/data-privacy-act/. Verification: **not verified** (HTTP 403; search results only).
26. Dind, A. J., Starr, J. S., & Arora, S. (2021). iPad-based apps to facilitate communication in critically ill patients with impaired ability to communicate: A preclinical analysis. *Indian Journal of Critical Care Medicine, 25*(11), 1232-1240. https://doi.org/10.5005/jp-journals-10071-24019. Verification: abstract-level.
27. Ohio State University. (2016). *Improving outcomes for mechanically ventilated patients with the Digital EZ Board* (ClinicalTrials.gov Identifier NCT02921776). https://clinicaltrials.gov/study/NCT02921776. Verification: official page (registry; results not read).
28. Vidatak. (n.d.). *VidaTalk* [Product, pricing and research pages]. https://www.vidatak.com/product. Verification: official page.
29. Cboard. (n.d.). *Cboard* [Website and GitHub repository]. https://www.cboard.io/en/. Verification: official page.
30. Communicare OU. (2023). *Communicare ICU* (Version 2.7) [Mobile app]. App Store. https://apps.apple.com/ph/app/communicare-icu/id1506614986. Verification: official page.
31. Society of Critical Care Medicine. (n.d.). *Patient Communicator* (Version 3.5) [Mobile app]. App Store. https://apps.apple.com/us/app/patient-communicator/id732242570. Verification: official page.

Other sources checked earlier and still unverified: Mencap hospital passport page (HTTP 403), CALL Scotland passports page (HTTP 404), Patient-Provider Communication Forum (HTTP 403), SCCM Google Play listing (no usable content), SPEACS-2 publications (not retrieved).
