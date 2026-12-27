# Kinig: Architecture

A static Next.js app. It has no backend, no database, no API routes and no third-party requests.

```
 Browser (patient device)
 ┌──────────────────────────────────────────────────────────────┐
 │  /app  KinigApp                                              │
 │   ├─ KinigProvider (store.tsx)                               │
 │   │    prefs ──► localStorage "kinig:prefs:v1" (UI prefs only)│
 │   │    message, pending, tab, session ──► memory only         │
 │   ├─ MessagePanel + Loop ── speech.ts ──► speechSynthesis     │
 │   ├─ Modes · Passport (<dialog>, passport in memory only)    │
 │   ├─ Communicate (board · builder · typing)                  │
 │   ├─ BodyView     (SVG figure · list)                        │
 │   ├─ Conversation                                            │
 │   ├─ Scanner      (single-switch)                            │
 │   └─ Settings     (<dialog>)                                 │
 │                                                              │
 │  lib/content.ts  curated phrases EN + FIL                    │
 │  lib/compose.ts  deterministic sentence rules                │
 │                                                              │
 │  sw.js  caches app shell only (HTML, /_next/static, icons)   │
 └──────────────────────────────────────────────────────────────┘
            ▲  GET pages and static assets only
            │
   Static hosting (Vercel or `next start`)
```

## Files

| Path | Purpose |
|---|---|
| `src/lib/content.ts` | All patient phrases, body regions, sensations, builder vocabulary and caregiver questions, in `{ en, fil }` pairs. |
| `src/lib/compose.ts` | Pure functions: `composeBuilder`, `bodyMessage`, `bodySummary`, `undoBuilder`. Each returns both languages, so a message survives a language switch. |
| `src/lib/loop.ts` | Kinig Loop state machine (`startLoop`, `reply`, `clarify`, `resume`, `acknowledge`). Pure. No timers, so nothing can advance without a tap. |
| `src/lib/speech.ts` | Picks an installed voice for the language. Returns `no-voice` or `unsupported` instead of using the wrong voice. |
| `src/lib/prefs.ts` | Loads and validates display preferences (`mode`, `large`, `bilingual`, …). Unknown keys and values are dropped. Migrates the v1.0 `simple` flag. |
| `src/lib/ui.ts` | Interface strings and demo scenarios. |
| `src/components/*` | UI. Each tab is one component. |
| `public/sw.js` | Service worker, registered only in production builds. |
| `src/app/print` | Printable board, rendered on the server as static HTML. |

## State and privacy

- **Messages** (`Message = { text: {en, fil} | string, urgent? }`) are held in React state. They are never written to storage. Kinig never sends them over the network itself; the one exception is an opt-in online voice (off by default), where the browser sends the text being spoken to that voice provider.
- **Loop** (`{ status, acknowledged, clarifications[] }`) sits next to the message. While the status is `clarify`, a new choice is appended to `clarifications` instead of replacing the message. Any other new choice starts a fresh message and closes the Loop.
- **Bilingual bridge:** curated messages carry both languages, so the panel renders the patient's language and the other one side by side with no translation step. Typed strings render once, with a "No verified translation" note.
- **Passport** lives in provider state with the message. It is never persisted, and is reset by Clear session.
- **Clear session** clears the message and any pending confirmation, then increments a `session` key. The tab content is keyed on it, so every local state (builder, body selection, conversation log, custom questions) remounts empty. Preferences are kept.
- **Demo scenario C** overrides `simple` and `assisted` in memory only. Reset returns to the saved preferences.

## Offline

- Fonts are self-hosted at build time by `next/font`, so no font requests are made at runtime.
- Illustrations are inline SVG.
- `sw.js?v=<build id>` names its cache `kinig-<build id>`. On install it fetches `/`, `/app` and `/print`, reads every `/_next/static/...` URL in their HTML and caches those assets. On activate it deletes older `kinig-*` caches.
- Pages are network-first (a new deploy is picked up when online) with a cache fallback. Hashed static assets are cache-first.
- `/sw.js` is served with `Cache-Control: no-store`, so updates are detected.
- Development (`next dev`) never registers the worker.

## Speech

`speechSynthesis` support and voices vary by device and browser. Kinig shows "Spoken aloud." only after the utterance's `end` event fires. If there is no voice for the language, it says so and the patient uses the on-screen text. Offline speech works only where the OS provides an on-device voice. This has not been tested across devices.

## Testing

- `npm test`: Vitest unit tests for composition, region mapping, content completeness and banned diagnostic wording.
- `npm run test:e2e`: Playwright against the production server on port 3200, one worker. Desktop Chrome and Pixel 7 emulation. Includes axe-core WCAG 2.2 AA scans, an overflow check at six widths, an offline test and a network-privacy test.

## V2 additions

| Path | Purpose |
|---|---|
| `src/app/page.tsx` | Landing page. An inline pre-paint script (`INTRO_GATE`) sets `html[data-intro="play"]` once per session unless reduced motion is on. `<html suppressHydrationWarning>` covers that attribute. |
| `src/components/Intro.tsx` | Opening animation: pure CSS keyframes on SVG and type, a Skip button and Escape, ends after ~4.2 s. Rendered only by the landing page. |
| `src/components/StoryDemos.tsx` | Landing hero message and the Kinig Loop walkthrough. Each wraps `KinigProvider isolated` (no storage, no page-wide changes). |
| `src/app/research/page.tsx` + `src/lib/research.ts` | Research page rendered from one typed data module (31 references, 18-row matrix, thematic review). `docs/EVIDENCE_MATRIX.md` mirrors it. |
| `src/components/Brand.tsx`, `src/app/brand` | Wordmark and lockup. Brand sheet, also the source of `public/og.png`. |
| `src/components/BodyView.tsx` | The silhouette (illustration) is separate from the interaction regions, which are rects and polygons clipped to the silhouette (`clipPath`), so hit areas match the body. Ids are generated with `useId` so several figures can coexist. |
| `src/lib/speech.ts` | `pickVoice(voices, lang, allowOnline)` uses on-device voices only unless `prefs.onlineVoice`. |
