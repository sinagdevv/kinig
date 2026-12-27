# Kinig: Brand

## Idea

*Kinig* is the Filipino root of *makinig*, "to listen". The identity is about the space between two people: one trying to say something and one trying to understand it.

- **Wordmark:** lowercase **kinig** set in Newsreader. The two dots of the *i*s are two participants: a **sage** dot (the patient) and an **ochre** dot (the listener). They are a pair, not decoration.
- **Symbol:** an open ear drawn in one continuous stroke, holding a small ochre dot: a message that has been received. It is not a medical cross, a sound wave or a speech-bubble cliché.
- **Opening ("The space between words"):** small signals appear on a forest-green field, settle into the two i-dots of the wordmark, and the wordmark gives way to the listening symbol before the page appears.

![Logo system](../evidence/v2/brand-system.png)

## Components

| Asset | Where |
|---|---|
| Primary wordmark | `src/components/Brand.tsx` → `<Wordmark />` (tones: `light`, `dark`, `mono`) |
| Symbol | `src/components/Mark.tsx` → `<Mark />` |
| Horizontal lockup | `<Lockup />` (symbol + wordmark) |
| Favicon / app icon | `public/icon.svg`, `src/app/icon.svg` |
| PWA icons | `public/icon-192.png`, `public/icon-512.png` (maskable) |
| Social preview | `public/og.png` (1200×630), wired in `src/app/layout.tsx` metadata |
| Brand sheet | `/brand` (not indexed), the source for `og.png` and the evidence image |

The wordmark is live type (Newsreader, self-hosted at build), not outlined paths, so it stays crisp and is read correctly by screen readers (`aria-label="Kinig"`). Exporting outlined SVG files for print partners is a follow-up.

## Colour

| Token | Hex | Use | Contrast on porcelain (#F3F2EA) |
|---|---|---|---|
| Forest | `#244B40` | Text, primary actions, symbol | ≈ 9:1 (AA/AAA text) |
| Ink | `#25312C` | Body text | ≈ 12:1 |
| Porcelain | `#F3F2EA` | Background | — |
| Sage | `#799889` | Patient dot, quiet lines | ≈ 2.9:1: **decorative only**, never for text |
| Ochre | `#D5AC65` | Listener dot, selection fill | ≈ 1.9:1: **decorative only**; text uses ochre-ink `#6B4A10` (≈ 7:1) |

The contrast figures are approximations from the token values. Automated axe scans verify the actual rendered text contrast. Meaning never depends on colour alone: pictograms, labels and shapes carry it.

## Typography

- **Atkinson Hyperlegible Next**: all interface and patient text. It was designed for low-vision legibility.
- **Newsreader**: wordmark and editorial headings on the public pages only. Never used for patient phrases.

## Motion

- The opening plays only on the landing page, once per browser session, never with reduced motion, and never on `/app`, `/print` or `/research`. It can be skipped with a button or Escape, and the page content underneath stays in the document the whole time.
- Inside the app, motion is limited to short state feedback (Loop and Conversation step changes). There are no entrance animations.

## Don'ts

No medical crosses, no gradients, no sound waves, no stock photography of patients, no mascots, and no ochre or sage text on light backgrounds.

## Licence

The logo, wordmark and brand sheet files are part of this repository and are covered by its [MIT License](../LICENSE) as copyrighted works. The MIT License grants **no trademark rights** in the name "Kinig" or its logo. The README uses only the horizontal lockup (`docs/images/logo-light.png` / `logo-dark.png`, generated from `<Lockup />`); the full brand sheet stays on this page.
