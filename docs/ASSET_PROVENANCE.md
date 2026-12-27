# Kinig: Asset provenance and licensing

Every visual and text asset shipped in Kinig, where it came from, and under what terms. No competitor artwork, interface or symbol set is included.

| Asset | Location | Origin | Licence / terms | Notes |
|---|---|---|---|---|
| Pictogram library (39 pictograms) | `src/components/Pictogram.tsx` | Original vector drawings made for Kinig in V2 (Dec 2026) using simple geometric primitives. | Project's own work (no licence file yet: see below) | Not traced or derived from ARASAAC, PCS, Widgit, SymbolStix or any other set. Before/after sheets: `evidence/v2/pictograms-v1.1.png`, `evidence/v2/pictograms-contact-sheet.png`, `…-mono.png`. Comprehension is **untested**. |
| Body illustration (front/back silhouette, regions, contours) | `src/components/BodyView.tsx` | Original vector geometry made for Kinig in V2. | Project's own work | Neutral adult; no organs, no gendered detail, no faces. |
| Bedside illustration | `src/components/LandingDemos.tsx` (`BedsideScene`) | Original vector drawing. | Project's own work | Fictional; respectful; no graphic medical imagery. |
| Kinig symbol and wordmark | `src/components/Mark.tsx`, `Brand.tsx`, `public/icon.svg` | Original. | Project's own work | See [BRAND.md](BRAND.md). |
| App icons, social image | `public/icon-*.png`, `public/og.png`, `public/shots/*.png` | Rendered from the original assets and app screenshots by Playwright. | Project's own work | |
| UI icons | `lucide-react` | Lucide icon set. | ISC licence | Used for interface controls (speak, close, undo…), not as communication symbols where a Kinig pictogram exists. |
| Fonts | Atkinson Hyperlegible Next; Newsreader | Google Fonts via `next/font` (self-hosted at build time). | SIL Open Font License 1.1 | No font requests at runtime. |
| Patient phrases (EN/FIL) | `src/lib/content.ts` | Written for Kinig. | Project's own work | **Filipino not yet reviewed by native speakers or clinicians.** |
| Research summaries | `src/lib/research.ts`, `docs/RESEARCH.md` | Written for Kinig from the cited sources. | Project's own work. Cited works keep their own copyright. | No figures or text copied from sources beyond short quotes. |

## Audio (V2.1)

| Asset | Location | Status |
|---|---|---|
| Filipino voice pack | `public/voice/manifest.json`, `public/voice/fil/` | **No audio files exist.** The manifest lists 157 curated phrases, all `missing`. Sourcing options and the blocker are in [VOICE_ARCHITECTURE.md](VOICE_ARCHITECTURE.md). Any future file must record its source (human recording with a signed redistribution release, or a licensed TTS output after a terms review), be labelled synthetic if generated, and stay `needs-review` until a native speaker approves it. |
| Test audio | generated inside `tests/e2e/v21.spec.ts` (silent WAV) | Test fixture only. Never written to `public/`, never shipped. |

## Third-party symbol sets considered and not used

| Set | Finding | Decision |
|---|---|---|
| ARASAAC | Terms reported as CC BY-NC-SA 4.0 with attribution (author Sergio Palao) and **no commercial use**. The terms page itself did not load; the terms were seen through related ARASAAC pages (see RESEARCH.md). | Not used. The non-commercial clause would conflict with the proposed institutional offering, and the terms could not be fully verified. Cboard (which uses ARASAAC) looked clearer in our V1.1 comparison, so our own set must be **tested**, not assumed equivalent. |
| PCS (Tobii Dynavox), Widgit, SymbolStix | Commercial licences. | Not evaluated. Would require a licence agreement. |

## Open items

- The repository has **no LICENSE file**. The owner must choose a licence before any public release. Until then, nothing here grants others rights to reuse Kinig's assets.
- Screenshots of competitor products taken during benchmarking were viewed locally and are **not** stored in this repository.
