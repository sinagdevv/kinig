<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/logo-dark.png">
  <img src="docs/images/logo-light.png" width="200" alt="Kinig">
</picture>

### Care begins with listening.

A bedside communication app for hospital patients who are awake but cannot speak:<br>
they express a need, and the caregiver can check that they understood it correctly, in Filipino and English.

**[Live demo](https://kinig.vercel.app/)** · [Research](docs/RESEARCH.md) · [Documentation](docs/SUBMISSION.md)

<br>

<img src="docs/images/loop-check.png" width="820" alt="Kinig in Filipino. The patient's message: 'Masakit ang kaliwang balikat ko' (my left shoulder hurts), with the English line beneath. The caregiver has entered what they understood, 'right shoulder', and the patient is asked 'Tama ba?' (Is that right?) with six answers.">

<sub>A fictional patient reports pain in the <b>left</b> shoulder; the caregiver heard <b>right</b>. The patient can now correct it.</sub>

</div>

<br>

## The problem

A breathing tube, a tracheostomy or recent surgery can leave a conscious adult unable to speak while they are in pain, thirsty or afraid. At the bedside, staff often fall back on yes/no questions and guessing. Reviews of ICU communication describe this gap and recommend combining communication tools with staff training [[1]](https://doi.org/10.1111/wvn.12146), while rating the evidence for communication aids as very low to low certainty [[2]](https://doi.org/10.1002/14651858.CD013379.pub2). Even when a patient points to a board, nothing confirms that the caregiver understood it correctly.

## How Kinig helps

- **Express:** two taps to a ready phrase, a front/back body map, a picture-based sentence builder, or an alphabet.
- **Understand:** every built-in phrase appears in **Filipino and English together**, so the patient and caregiver can each read the language they know best.
- **Confirm:** an optional check where the patient confirms or corrects what the caregiver understood.
- **Adapt:** full board, Simple, Yes/No, large display or one-switch scanning, chosen with the patient.

It opens in a browser with no account, works offline after the first visit, and keeps nothing about the patient after the session ends. Kinig itself sends no patient text anywhere; the only exception is optional online voices, which are off by default and send the spoken text to the voice provider if a caregiver turns them on.

## Kinig Loop

```mermaid
flowchart TD
    A["Patient: 'Masakit ang kaliwang balikat ko.'<br/><i>I feel pain in my left shoulder</i>"] --> B["Caregiver checks:<br/>'Pain in your right shoulder?'"]
    B --> C{"Patient answers"}
    C -- "No" --> D["Clarification needed<br/><i>the patient may add words; the original stays</i>"]
    D --> B2["Caregiver checks again:<br/>'Pain in your left shoulder?'"]
    B2 --> E{"Patient answers"}
    E -- "Yes" --> F["Understanding confirmed by the patient"]
    C -- "Wait / Please repeat" --> B
```

<table>
<tr>
<td width="50%"><img src="docs/images/loop-check.png" alt="The caregiver's interpretation, right shoulder, shown beside the patient's own words about the left shoulder."></td>
<td width="50%"><img src="docs/images/loop-confirmed.png" alt="After clarification: the original message plus an added line, the English translation updated, and the state 'Understanding confirmed by the patient'."></td>
</tr>
<tr>
<td><sub>The caregiver's interpretation is shown <b>beside</b> the patient's words, never in place of them.</sub></td>
<td><sub>Here the patient also adds "Nahihilo ako" (I feel dizzy). It is added, the original stays, and the patient confirms. The check is optional; simple messages show at once.</sub></td>
</tr>
</table>

Confirmation means the caregiver understood the message. It does **not** mean consent, that care was given, or a clinical finding. Nothing advances on a timer; silence and "Wait" never count as answers. The Loop is inspired by the teach-back method [[3]](https://doi.org/10.1371/journal.pone.0231350), but it is not a validated teach-back tool.

## Key features

<table>
<tr>
<td width="50%"><img src="docs/images/board.png" alt="Communication board with quick answers, eight illustrated topics and a bilingual message."><br><b>Communication board.</b> Yes / No / Not sure / Wait are always on screen; any phrase is two taps away; <b>Speak</b> is the main action.</td>
<td width="50%"><img src="docs/images/body.png" alt="Body map with the patient's left shoulder selected, labelled Patient's right and Patient's left, and a three-step flow."><br><b>Body map.</b> Front and back views in the <b>patient's own</b> left and right, tested for every region. The caregiver summary states only what was selected.</td>
</tr>
<tr>
<td><img src="docs/images/mode-simple.png" alt="Simple mode with six large tiles: Yes, No, Wait, pain, thirst, assistance."><br><b>Modes that adapt.</b> Full, Simple, Yes/No, large display, one-switch scanning, and confirm-each-choice. Never assigned from a diagnosis.</td>
<td><img src="docs/images/conversation.png" alt="Caregiver asks 'Are you comfortable?' in English and Filipino; the patient answered No and is asked to confirm."><br><b>Conversation.</b> The caregiver asks; the patient answers, then confirms that the answer is what they meant.</td>
</tr>
<tr>
<td><img src="docs/images/passport.png" alt="Communication passport card: How I communicate."><br><b>Communication passport.</b> "How I communicate" for the next shift, kept for this session only. It holds no name, ID or diagnosis.</td>
<td><img src="docs/images/offline.png" alt="App header showing 'Offline. Kinig still works.'"><br><b>Offline and on paper.</b> Works offline after the first visit; a <a href="docs/images/print.png">printable bilingual board</a> covers the case with no device at all.</td>
</tr>
</table>

## Research and evidence

| Kinig design choice | What published work supports | Strength |
|---|---|---|
| Picture + phrase + letter boards | Boards may ease communication for ventilated patients; mixed boards are preferred [[4]](https://doi.org/10.1016/j.aucc.2024.04.006) [[5]](https://doi.org/10.4103/ijnmr.IJNMR_68_17) | Direct, low certainty |
| Large type, fewer choices, training | Use rose after training, then declined; nurses asked for larger font and fewer options [[6]](https://doi.org/10.4102/hsag.v24i0.1162); SPEACS combined training, devices and speech pathology [[7]](https://doi.org/10.1016/j.hrtlng.2013.11.010) | Direct (multi-component) |
| Checking understanding | Teach-back effective in 19 of 20 studies [[3]](https://doi.org/10.1371/journal.pone.0231350) | Indirect: the Loop is a hypothesis |
| Language | Professional interpreters improve care for limited-English patients [[8]](https://doi.org/10.1111/j.1475-6773.2006.00629.x) | Indirect: phrase pairs are **not** interpretation |
| Body map | Touch-screen pain drawings agree with paper in outpatients [[9]](https://doi.org/10.1097/AJP.0000000000000230) | Indirect: doesn't validate Kinig's map |

None of these studies evaluated Kinig. The full review, with verification levels, is in [RESEARCH.md](docs/RESEARCH.md), the [evidence matrix](docs/EVIDENCE_MATRIX.md) and the app's `/research` page.

## How Kinig differs from existing tools

Mature tools already exist. VidaTalk lists 45 languages including Tagalog and has a registered trial. Cboard is free, open source, works offline and supports switch scanning. Communicare ICU and SCCM's Patient Communicator are free apps. Printed boards are cheap and dependable. Kinig claims no capability that none of them has. Its contribution is the **combination** of:

- curated Filipino shown beside English;
- an optional check-and-correct loop between patient and caregiver;
- accessible modes, including one-switch scanning;
- browser access with no install, no account and no backend.

Whether that combination works better on a Philippine ward is the question a pilot has to answer. Evidence-labelled comparison: [COMPETITIVE_ANALYSIS.md](docs/COMPETITIVE_ANALYSIS.md).

## Technical architecture

```mermaid
flowchart LR
    HOST["Static hosting"] -- "pages and assets only" --> SW["Service worker<br/>offline cache"]
    SW --> APP["Next.js · React · TypeScript"]
    APP --> COMP["Curated EN/FIL phrases<br/>+ fixed composition rules"]
    COMP --> MEM["Session memory<br/>messages · checks · passport"]
    APP --> PREF["localStorage<br/>display settings only"]
    MEM --> VOICE["Speech: recording → on-device voice → text only"]
    VOICE -. "only if a caregiver allows online voices" .-> TTS["Browser's online voice provider"]
```

There is no backend, database, account or analytics. Patient messages live only in page memory and are wiped by **Clear session**. Sentences are built from curated phrase pairs by fixed rules, never by AI. Online voices (for example Edge's Filipino voice) send the spoken text to the browser's provider, so they are **off by default**. Details: [ARCHITECTURE.md](docs/ARCHITECTURE.md) · [VOICE_ARCHITECTURE.md](docs/VOICE_ARCHITECTURE.md) · [SAFETY.md](docs/SAFETY.md).

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3201
npm run build && npm run start      # http://localhost:3200 (production, offline-capable)
npm run typecheck && npm run lint && npm test && npm run test:e2e
```

Node.js 22.6+. No API keys or environment variables are needed.

## Validation and limitations

**Done (automated):** typecheck, lint, production build; 38/38 unit tests; 161 browser tests passed, 13 skipped (Chrome and Pixel 7 emulation; accessibility scans, offline, privacy and left/right checks). Details: [VALIDATION.md](docs/VALIDATION.md).

**Not done:**
- **Not clinically validated.** No testing with patients or clinicians. Kinig is not a nurse-call, alert or diagnostic system.
- **No Filipino audio:** 0 of 157 recordings exist; the voice-pack architecture is ready.
- Filipino wording and pictograms have not yet been reviewed by native speakers or tested with users.
- Only Chromium has been tested; Safari, Firefox, real devices, switches and manual screen-reader testing are not yet done.

## Roadmap

1. Filipino voice playback (proposed future enhancement): record or license the 157 Filipino voice clips, reviewed by native speakers.
2. Review the content with Filipino-speaking nurses, a speech-language pathologist and native speakers.
3. Test pictogram comprehension (ISO 9186-1 method).
4. Run accessibility testing with switch, screen-reader and low-vision users.
5. Run a simulation study measuring communication accuracy and time to complete tasks, against a printed board.
6. Run a supervised hospital pilot with ethics approval and privacy review.

## License and author

Source code and original assets are released under the [MIT License](LICENSE). Copyright (c) 2026 John Ray P. Cacananta. Third-party fonts (SIL OFL 1.1) and libraries keep their own licences ([ASSET_PROVENANCE.md](docs/ASSET_PROVENANCE.md)). The licence covers the logo files but grants no trademark rights in the Kinig name or logo. All examples and screenshots use fictional data.
