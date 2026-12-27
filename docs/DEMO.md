# Kinig: Pitch and live demonstration

All scenarios are fictional. Every step below works in the current build. Nothing is simulated.

## Two-minute pitch (spoken)

> **(0:00)** Picture someone in an ICU bed, awake, with a breathing tube. Their shoulder hurts. They can't say so. The nurse is kind and busy, and asks: "Are you okay?" The patient nods, because nodding is all they have.
>
> **(0:20)** Reviews of communication aids in intensive care, including a Cochrane review, find their benefits uncertain, with very low to low-certainty evidence, but they point to boards, staff training and checking understanding as worth testing. Tools exist: paper boards, VidaTalk, Communicare, SCCM's Patient Communicator, Cboard. Most of them stop once the patient points. Nobody checks whether the nurse understood.
>
> **(0:40)** Kinig is built around the whole exchange: **express, understand, confirm, clarify.** The patient taps "pain" and their left shoulder, in Filipino. The nurse sees it in English. The nurse says back what they understood, and the patient confirms, or adds "I'm also dizzy" without starting over.
>
> **(1:05)** It adapts to the patient: a full board, six big choices, just Yes/No, single-switch scanning, large display. The patient chooses, not a diagnosis. A communication passport tells the next nurse "give me extra time" and "ask one question at a time."
>
> **(1:25)** It runs in any browser, works offline, needs no account, and stores nothing about the patient. Clear session wipes the tablet for the next bed. It is not a nurse call and it never diagnoses.
>
> **(1:45)** It hasn't been tested with patients yet. Our next step is review by Filipino-speaking nurses and a supervised pilot. Care begins with listening. Kinig helps make sure what we hear is what the patient meant.

## Three-minute live demo (V2)

**Before you present:** `npm run build && npm run start`, open `http://localhost:3200/app` once while online (this installs the offline cache), and use a fresh browser window for the landing page so the opening plays. If the device has no on-device Filipino voice, Kinig says so. Show that instead of hiding it.

| Time | Step | Do | Say |
|---|---|---|---|
| 0:00 | Opening | Open `http://localhost:3200/` and let the 4-second opening play (or press Skip) | "The two dots in *kinig* are two people. The space between their words is what we're designing for." |
| 0:10 | Fictional patient | **Open Kinig** | "Fictional: Mr. Santos, 58, after heart surgery, still intubated. Awake, uncomfortable, can't speak." |
| 0:15 | Body | **FIL** → **Katawan** → tap the shoulder on the **viewer's right** (← *Kanan ng pasyente* … *Kaliwa ng pasyente* →) → **Sakit** → **Ipakita ang mensahe ko** | "Three taps: where, what, show. The figure faces us, so his left is on our right, and it's labelled." |
| 0:40 | Bilingual message | Point at *Masakit ang kaliwang balikat ko.* / ENGLISH *I feel pain in my left shoulder.* → **Bigkasin** | "His words in Filipino, the nurse's in English. Fixed phrase pairs, never machine translation." |
| 0:55 | Caregiver misunderstands | **Tiyakin ang pagkaunawa** → type in *Naintindihan ng tagapag-alaga*: "Masakit ang kanang balikat mo" | "The nurse heard 'right'. Kinig doesn't detect that. The patient does." |
| 1:10 | Patient corrects | Patient taps **Hindi** → **Makipag-usap → Bumuo → Nararamdaman ko → Nahihilo → Gamitin ang pangungusap** → nurse clears the field, checks again → **Oo** | "The original stays. His addition is labelled. Confirmed means understood, not consent, not care given." |
| 1:45 | Accessible mode | **Tagapag-alaga → Paraan ng pakikipag-usap → Oo / Hindi + Malaking display → Tapos** | "Later he's tired. Four huge answers, including Wait. He chooses." Optional: Scanning, then Space on **Oo**. |
| 2:10 | Passport | **Tagapag-alaga → Communication passport** → *Pagtango o pag-iling*, *Bigyan ako ng dagdag na oras sumagot* → **Ipakita ang card** | "For the next shift: how he communicates and what helps. No name, no diagnosis, nothing saved." |
| 2:30 | Research | Open `/research`, scroll to the matrix | "Each feature names what the evidence supports, and what it doesn't." |
| 2:45 | Offline | DevTools → Network → **Offline** → reload `/app` → tap **Oo** | "Wi-Fi drops; Kinig keeps working." (Automated test verifies this.) |
| 2:55 | Clear | **Tagapag-alaga → Burahin ang session** | "Next patient. Message, check and passport gone." |

## Filipino speech in the demo (V2.1)

Be explicit with judges. **Kinig has no Filipino recordings yet (0 / 157).** On this laptop:
- **Chrome:** no Filipino voice exists. Kinig shows "Walang boses…" and the large text carries the message.
- **Edge:** Filipino exists only as an online voice. By default Kinig refuses it for privacy. To demonstrate speech, open **Tagapag-alaga → Mga setting ng accessibility → Boses**, show the availability panel ("0 / 157"; "Online na boses lang…"), tick **Payagan ang online na boses**, then tap **Bigkasin**. Say: "This sends the fixed phrase to Microsoft's online voice. That's why it's off by default."
- The landing page has four short sections: purpose, the Kinig Loop walkthrough, features and research. The opening plays once per browser session (use a new window).

## Optional scenarios (Settings → Demonstration)

- **A.** Awake intubated patient describing discomfort (body map + intensity).
- **B.** After surgery: basic needs ("Am I allowed to drink?" is a question, not a request for water).
- **C.** Yes/No board with assisted selection, for this demo only. **Reset demo** restores the previous settings.

## Recording

A silent automated walkthrough recording (including the opening) is in `evidence/v2/recordings/` (made with Playwright's video capture, so it is not a narrated human demo). A narrated screen recording still needs to be made by the presenter.
