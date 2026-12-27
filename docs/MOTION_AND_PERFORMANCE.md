# Kinig: Motion and performance (V2.1)

## Method

- **Tool:** `scripts/perf.mjs` drives **real Microsoft Edge 159, headed, with GPU**, through Playwright on the development laptop (Windows 11, 16 GB). Production build on `localhost:3200`.
- **Profiles:** *desktop* 1440×900; *phone* = Pixel 7 emulation with **4× CPU throttling** (a stand-in for a mid-range phone, not a real one).
- **Measured:** FCP, LCP and CLS (PerformanceObserver); long tasks; main-thread frame intervals from `requestAnimationFrame` during the opening (first 4.8 s) and during continuous wheel scrolling of the whole page; main-thread busy % from CDP `Performance.getMetrics` (TaskDuration ÷ wall time); JS heap; slowest click event duration in the demos.
- **Frame figures:** the laptop display runs at about 144 Hz (≈ 6.9 ms frames). "> 17 ms" is the share of frames that missed a 60 fps budget. 60 fps is a target on capable devices, not a guarantee.
- **Limits:** one laptop. Run-to-run variance is large, especially on the phone profile, so final comparisons use **three interleaved runs**. The V2 baseline was a **single run** taken before any change; V2 cannot be re-measured now because there is no V2 snapshot (only V1.1 was backed up). Machine conditions also drifted during the session (desktop FCP rose from ~236 ms early on to ~550–700 ms later for comparable pages), so cross-time comparisons are weaker than same-time A/B comparisons. Raw JSON: `evidence/v2.1/perf/`. Summary: `evidence/v2.1/test-results/perf-summary.txt`.

## What was wrong (diagnosis before changing anything)

A trace of the phone profile showed the cost was **loading, not scrolling**: parsing, compiling and hydrating three live demos (including the full body map) at page load. Paint and raster during the scroll were each under 50 ms in total. V2 baseline (single run):

| | FCP | Long tasks (total / worst) | Scroll frames > 17 ms | Main thread busy while scrolling | Slowest demo click |
|---|---|---|---|---|---|
| Desktop | 236 ms | 118 / 68 ms | 0.6% | 4.2% | 64 ms |
| Phone (4× CPU) | 1428 ms | 1878 / **799 ms** | 1.1% | 35.7% | **168 ms** |

## What changed

1. **Deferred heavy demos:** the body-map and mode demos are code-split (`next/dynamic`) and mount at the first idle moment after load, or when within 600 px of the viewport. They have **responsive reserved heights** measured at each width, so nothing shifts when they arrive.
2. **Light, isolated story pieces:** the hero, pictogram chapter and Loop walkthrough are small and render immediately.
3. **Reveals on section headers only:** a single IntersectionObserver adds `.is-in` once; opacity and transform only, 0.6 s. The first version revealed **whole sections**, and an A/B test showed it caused the jank (phone profile 7.1% slow frames vs 1.0% with motion off), so it was narrowed to headers.
4. **No global `scroll-behavior: smooth`:** smooth scrolling is applied only to in-page anchor clicks (`scrollIntoView`). Mouse-wheel and touch scrolling stay fully native. Removing the global rule reduced phone-profile jank in testing.
5. **Parallax removed:** a single rAF-throttled implementation was tried, measured, and showed no benefit worth its main-thread cost, so it was deleted.
6. **Offscreen demos pause:** the scanning demo's highlight timer runs only while visible.
7. **Opening hand-off:** the opening ends by "settling" only the nav lockup and the hero copy (0.6 s).
8. **Sticky, opaque nav** keeps *Open Kinig* available without a backdrop blur.
9. **Reduced motion:** no opening, no reveals, no settle, no smooth anchors, and everything visible. Without JavaScript, everything is visible too. `/app` and `/print` have no landing motion (browser-tested).

## Results (V2.1, final build, three runs each)

Same build, same session, interleaved. *Motion* = normal visitor; *reduced* = `prefers-reduced-motion`.

| Profile | Condition | Scroll frames > 17 ms (3 runs) | Main thread busy | FCP (3 runs) | CLS |
|---|---|---|---|---|---|
| Desktop | motion, scroll immediately after the opening | 2.0 / 1.4 / 0.6 % | 11% | 556 / 648 / 712 ms | 0.0003 |
| Desktop | motion, visitor pauses 3 s on the hero | 1.0 / 0.7 / 0.2 % | 11% | 716 / 560 / 740 ms | 0.0003 |
| Desktop | reduced motion (earlier final run) | 0.5 / 0.5 / 0.3 % | 7% | 708 / 804 / 624 ms | 0 |
| Phone 4× | motion, scroll immediately after the opening | 10.0 / 10.9 / 6.7 % | 45% | 1664 / 1372 / 1252 ms | 0 |
| Phone 4× | motion, visitor pauses 3 s on the hero | 3.9 / 3.2 / 1.9 % | 49% | 1104 / 968 / 628 ms | 0 |
| Phone 4× | reduced motion (earlier final run) | 1.6 / 1.8 / 0.9 % | 31% | 848 / 792 / 1724 ms | 0 |

Phone-profile load compared with the V2 single run: long-task total about 1.1–1.5 s, worst about 300–540 ms (V2: 1878 / 799 ms). The slowest demo click was 80–190 ms (V2: 168 ms), which varies too much to claim an improvement.

## Honest reading

- **Improved:** worst main-thread blocking on load (about halved), with no layout shift (CLS 0 on the phone profile, 0.0003 on desktop).
- **Not improved / regressed:** scrolling on the throttled phone profile is **worse than with motion off** when the visitor scrolls the instant the opening ends (≈ 7–11% slow frames vs ≈ 1–2%). With a short pause on the hero it is ≈ 2–4%. On desktop the difference is ≈ 1–2% vs ≈ 0.5%.
- **The visible stutter the user reported** was not reproduced at the V2 baseline on this laptop's desktop profile (0.6% slow frames). It may come from a slower device, a busier browser, or the phone-class load cost, which is the part V2.1 targets.
- **Not done:** real phones and tablets, Safari, Firefox, low-power mode, and memory under long sessions (JS heap stayed at about 4–5 MB in all runs).

## Recordings

`evidence/v2.1/recordings/`: `before-v2-*.webm` and `after-v2.1-*.webm` (desktop and 4× CPU phone profile, captured by the probe; Playwright video capture adds its own overhead). Filipino speech behaviour: `evidence/v2.1/voice/filipino-playback-edge.webm`.

## Remaining work

Test on real mid-range Android and iOS devices. Consider skipping the opening entirely on low-end devices (for example when `navigator.hardwareConcurrency ≤ 4`). Consider server-rendering a static preview of the body map instead of hydrating the full component.
