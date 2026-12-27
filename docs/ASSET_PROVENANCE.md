# Kinig: Asset provenance and licensing

Every visual and text asset shipped in Kinig, where it came from, and under what terms. No competitor artwork, interface or symbol set is included.

| Asset | Location | Origin | Licence / terms | Notes |
|---|---|---|---|---|
| Pictogram library (39 pictograms) | `src/components/Pictogram.tsx` | Original vector drawings made for Kinig in V2 (Dec 2026) using simple geometric primitives. | MIT (see [LICENSE](../LICENSE)) | Not traced or derived from ARASAAC, PCS, Widgit, SymbolStix or any other set. Before/after sheets: `evidence/v2/pictograms-v1.1.png`, `evidence/v2/pictograms-contact-sheet.png`, `…-mono.png`. Comprehension is **untested**. |
| Body illustration (front/back silhouette, regions, contours) | `src/components/BodyView.tsx` | Original vector geometry made for Kinig in V2. | MIT | Neutral adult; no organs, no gendered detail, no faces. |
| Bedside illustration | `src/components/LandingDemos.tsx` (`BedsideScene`) | Original vector drawing. | MIT | Fictional; respectful; no graphic medical imagery. |
| Kinig symbol and wordmark | `src/components/Mark.tsx`, `Brand.tsx`, `public/icon.svg` | Original. | MIT for the files; no trademark rights in the Kinig name or logo | See [BRAND.md](BRAND.md). |
| App icons, social image | `public/icon-*.png`, `public/og.png`, `public/shots/*.png` | Rendered from the original assets and app screenshots by Playwright. | MIT | |
| UI icons | `lucide-react` | Lucide icon set. | ISC licence | Used for interface controls (speak, close, undo…), not as communication symbols where a Kinig pictogram exists. |
| Fonts | Atkinson Hyperlegible Next; Newsreader | Google Fonts via `next/font` (self-hosted at build time). | SIL Open Font License 1.1 (OFL.txt confirmed in the google/fonts repository for both, 2026-12-27). Not relicensed; OFL terms continue to apply to the font files. | No font requests at runtime. |
| Patient phrases (EN/FIL) | `src/lib/content.ts` | Written for Kinig. | MIT | **Filipino not yet reviewed by native speakers or clinicians.** |
| Research summaries | `src/lib/research.ts`, `docs/RESEARCH.md` | Written for Kinig from the cited sources. | MIT for our text. Cited works keep their own copyright. | No figures or text copied from sources beyond short quotes. |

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

- **Licence (2026-12-28):** Kinig's original source code, documentation, pictograms, illustrations and screenshots are released under the [MIT License](../LICENSE), Copyright (c) 2026 John Ray P. Cacananta. This was required by the hackathon rules and authorised by the author.
- **Brand:** the MIT License covers the logo and wordmark *files* as copyrighted works. It grants **no trademark rights** in the name "Kinig" or its logo.
- **Third-party components keep their own licences** and are not relicensed. Runtime dependencies (audited from `node_modules`): MIT (Next.js, React and others), ISC (lucide-react, picocolors), Apache-2.0 (@swc/helpers, baseline-browser-mapping), BSD-3-Clause (source-map-js), CC-BY-4.0 (caniuse-lite, build-time browser data). Fonts: SIL OFL 1.1. None conflicts with publishing Kinig's code under MIT, and none is vendored into the repository.
- Screenshots of competitor products taken during benchmarking were viewed locally and are **not** stored in this repository.
