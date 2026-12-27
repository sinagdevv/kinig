# Kinig: Accessibility

Accessibility is how Kinig works, not something added later. Target: WCAG 2.2 AA, plus AAC-specific needs that WCAG does not cover.

## Interaction paths

```
                       ┌──────────────── patient ────────────────┐
 direct touch ─────────┤ Quick answers · Topics → Phrases         │
 keyboard (Tab/Enter) ─┤ Build: starter → item → place            ├──► Message panel
 single switch ────────┤ Type: on-screen ABC keys / device keys   │     (stays until cleared)
 (Space/Enter)         │ Body: picture or list → feel → 0–10      │       ├─ Speak (device voice)
 assisted selection ───┤   └─ "Is this what you want to say?"     │       ├─ Show large / turn around
                       └──────────────────────────────────────────┘       └─ Clear
 caregiver ──► Conversation question ──► patient answer ──► patient confirms ──► session list
 no device ──► /print bilingual paper board
```

## V2.1 changes

- **Speech feedback:** "Preparing voice…", "Playing Kinig's recording…", "Speaking with this device's voice…", or a clear reason why nothing is spoken. **Stop** replaces Speak while speaking. Communication never depends on sound.
- **Voice settings:** language, playback source, online-voice opt-in, speed, live availability, and a sample ("Oo." / "Yes.").
- **Landing motion:** section reveals and light parallax only when motion is allowed. With reduced motion, everything is static and visible. Without JavaScript, everything is visible. Native scrolling is untouched (browser-tested). Smooth anchor scrolling is landing-only and off with reduced motion. The patient app has none of this (tested).

## V2 changes

- **Body map:** a continuous silhouette with selection regions clipped to the body (no invisible oversized targets). Each region is a focusable `role="checkbox"` with its patient-relative name ("Left shoulder"). The Whole/Upper/Lower zoom enlarges small regions (about 1.2–1.5× depending on screen shape), and the grouped list view gives full-size buttons. Selected places appear as named chips with remove and Undo.
- **Progressive body flow:** three steps, with the sensation and the number optional.
- **Caregiver panel:** secondary controls moved out of the patient's way. Language stays visible.
- **Message panel:** one primary action (Speak); secondary actions are smaller and shown only when there is a message.
- **Simple and Yes/No boards** fill the available height in a balanced grid.
- **Pictograms:** a new original figurative set. Every pictogram sits next to a text label and reads in monochrome and high contrast. Comprehension is untested.
- **Opening animation:** landing page only, skippable by button or Escape, never with reduced motion. Content stays in the document throughout.

**Target size:** Kinig's 64 CSS px goal for primary bedside controls is a *product* target. WCAG 2.2 SC 2.5.8 (Target Size, Minimum) requires 24 × 24 CSS px. Secondary controls (for example the 48 px "Show large") meet WCAG but not the 64 px product goal, by design.

## What is implemented

| Need | Implementation |
|---|---|
| Large targets | Topic tiles ≥ 128 px tall, quick answers ≥ 88 px, tabs and builder tokens ≥ 64 px. The 64 px minimum for main-board choices is checked by a browser test. Simplified tiles ≥ 144 px. |
| Words and pictures together | Every topic and quick answer has an original pictogram plus a text label. Builder tokens have icons. |
| Text size | Standard / Large (125%) / Largest (150%). All sizes are in rem. Layout is tested for overflow at 150% from 320 px up. |
| Contrast | Default palette text is ≥ 4.5:1 (axe checks). A high-contrast mode switches to pure black on white with black borders. |
| Keyboard | Every control is a native `button`, `input` or `dialog`. Tabs follow the ARIA tab pattern with arrow keys. Body regions are focusable `role="checkbox"` and toggle with Enter or Space. Focus is visible (3 px outline). |
| Screen readers | Landmarks, labelled groups, `aria-pressed` and `aria-checked` states, `aria-live` on the message, builder sentence and body summary. Speech status uses `role="status"`. Page `lang` switches to `fil`. |
| Body picture alternative | "List" shows every region as a full-width toggle button, including the regions only visible on the back. |
| Patient's left and right | On-screen "Patient's right / Patient's left" labels that swap with the view. Unit and browser tests check the geometry. |
| Reduced motion | Follows `prefers-reduced-motion`. A manual toggle is in Settings. The app has no transitions that delay communication. The landing animation is skipped. |
| Handedness | Message action buttons move to the left or right side. |
| Communication modes | Header **Mode** button opens a single screen the patient can see. **Board:** Full board (8 topics, builder, typing), Simple (6 large choices: Yes, No, Not sure, Pain, Thirst, Help), Yes/No (4 tiles ≥ 150 px: Yes, No, Not sure, Wait). **Adaptations:** Large display, Scanning, Confirm each choice, Read aloud. The cards are scannable, so a switch user can choose their own mode. |
| Large display | Bigger pictograms (about 88 px), message text up to 4 rem, 2-column tiles on tablets, taller tokens. Layout tested in landscape at 1024×768 and 1194×834. |
| Body-map orientation | Face on the front view, hair and spine on the back view, R/L (KN/KL in Filipino) beside the hands, plus "Patient's right/left" headers. |
| Unsteady selection | Assisted selection: every choice asks "Is this what you want to say?" before it is shown. |
| Single-switch scanning | Choices highlight one at a time at 1, 1.5, 2.5 or 4 s. Space or Enter selects. Scanning restarts from the top after each selection. Esc pauses, and "Pause" is itself one of the scanned items. A visible bar has Pause/Resume and Stop. Inside a dialog, only that dialog's choices are scanned. |
| Literacy | Pictograms, quick answers and caregiver yes/no questions work without reading. The alphabet board is in ABC order and includes Ñ and NG. |
| Fatigue | Messages never time out. Any phrase is reachable in two taps. Quick answers are always visible. |
| No device | Printable bilingual A4 board. |

## Honest limits

- **Switch hardware:** scanning responds to Space and Enter key events. Many switch interfaces can be set to send these, but **no physical switch has been tested**.
- **No eye tracking, head tracking or brain–computer interface support.**
- **Scanning is linear**, not row-column. With the full board this can be slow. The simplified board is the better option for scanning users.
- **Body figure on small phones:** forearm and lower-leg regions are about 40 px wide at 390 px screen width, below the 64 px target. The list view is the alternative.
- **Screen reader testing** has been automated (axe-core) only. Manual NVDA, VoiceOver and TalkBack passes have not been done.
- Pictograms are original and untested for recognition. In our informal side-by-side check, Cboard's default ARASAAC pictograms were more figurative than ours (see [BENCHMARKS.md](BENCHMARKS.md)). Improving or licensing a tested symbol set is a priority after the hackathon. In v1.1 only the pain pictogram was refined.
- The header has five controls. On 320–390 px phones it wraps onto two rows.

## Automated checks

`tests/e2e/app.spec.ts → accessibility scans` runs axe-core with the `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa` and `wcag22aa` tags on the landing page, the printable board, every app tab, the builder, the Settings dialog and high-contrast mode. See [VALIDATION.md](VALIDATION.md) for the latest results.
