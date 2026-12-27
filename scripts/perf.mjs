// Landing-page performance probe. Runs real Microsoft Edge (headed, GPU) via Playwright.
// Usage: LABEL=v2 node scripts/perf.mjs   (server on :3200). Writes evidence/v2.1/perf-<label>-<profile>.json
// Numbers are from one developer laptop; they are indicative, not a lab benchmark.
import { chromium, devices } from "@playwright/test";
import { mkdirSync, writeFileSync } from "node:fs";

const BASE = process.env.BASE_URL ?? "http://localhost:3200";
const LABEL = process.env.LABEL ?? "run";
const OUT = "evidence/v2.1";
mkdirSync(`${OUT}/recordings`, { recursive: true });

const probe = () => {
  const w = window;
  w.__perf = { lcp: 0, cls: 0, longtasks: [], fcp: 0, frames: [], events: [] };
  new PerformanceObserver((l) => l.getEntries().forEach((e) => (w.__perf.lcp = e.startTime))).observe({ type: "largest-contentful-paint", buffered: true });
  new PerformanceObserver((l) => l.getEntries().forEach((e) => { if (!e.hadRecentInput) w.__perf.cls += e.value; })).observe({ type: "layout-shift", buffered: true });
  new PerformanceObserver((l) => l.getEntries().forEach((e) => w.__perf.longtasks.push([Math.round(e.startTime), Math.round(e.duration)]))).observe({ type: "longtask", buffered: true });
  new PerformanceObserver((l) => l.getEntries().forEach((e) => { if (e.name === "first-contentful-paint") w.__perf.fcp = e.startTime; })).observe({ type: "paint", buffered: true });
  new PerformanceObserver((l) => l.getEntries().forEach((e) => w.__perf.events.push([e.name, Math.round(e.duration)]))).observe({ type: "event", buffered: true, durationThreshold: 16 });
  let last = performance.now();
  const loop = (t) => { if (w.__rec) w.__perf.frames.push(t - last); last = t; requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
};

const stats = (f) => {
  if (!f.length) return null;
  const s = [...f].sort((a, b) => a - b);
  const q = (p) => +s[Math.min(s.length - 1, Math.floor(p * s.length))].toFixed(1);
  return { frames: f.length, median: q(0.5), p95: q(0.95), p99: q(0.99), over17: +(f.filter((x) => x > 17.5).length / f.length * 100).toFixed(1), over33: +(f.filter((x) => x > 34).length / f.length * 100).toFixed(1) };
};

async function run(profile) {
  const browser = await chromium.launch({ channel: "msedge", headless: false });
  const opts = profile === "mobile" ? { ...devices["Pixel 7"] } : { viewport: { width: 1440, height: 900 } };
  // REDUCED=1 emulates prefers-reduced-motion: same build, motion off (isolates the cost of motion).
  const ctx = await browser.newContext({ ...opts, reducedMotion: process.env.REDUCED ? "reduce" : "no-preference", recordVideo: { dir: `${OUT}/recordings/tmp-${LABEL}-${profile}`, size: profile === "mobile" ? { width: 412, height: 915 } : { width: 1280, height: 800 } } });
  await ctx.addInitScript(probe);
  const page = await ctx.newPage();
  const cdp = await ctx.newCDPSession(page);
  await cdp.send("Performance.enable");
  if (profile === "mobile") await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });

  // Opening: record frames from navigation until the opening has finished.
  await page.goto(BASE + "/", { waitUntil: "commit" });
  await page.evaluate(() => (window.__rec = true)).catch(() => {});
  await page.waitForTimeout(4800);
  const opening = await page.evaluate(() => { const f = window.__perf.frames.slice(); window.__perf.frames = []; return f; });

  // Optional pause before scrolling (SCROLL_DELAY ms), e.g. to model a visitor reading the hero first.
  await page.waitForTimeout(Number(process.env.SCROLL_DELAY ?? 0));
  // Continuous scrolling with the mouse wheel / touch-like steps, top to bottom.
  const m0 = Object.fromEntries((await cdp.send("Performance.getMetrics")).metrics.map((m) => [m.name, m.value]));
  const t0 = Date.now();
  if (profile === "mobile") {
    for (let i = 0; i < 40; i++) { await page.mouse.wheel(0, 260); await page.waitForTimeout(50); }
  } else {
    for (let i = 0; i < 70; i++) { await page.mouse.wheel(0, 120); await page.waitForTimeout(30); }
  }
  await page.waitForTimeout(600);
  const wall = (Date.now() - t0) / 1000;
  const m1 = Object.fromEntries((await cdp.send("Performance.getMetrics")).metrics.map((m) => [m.name, m.value]));
  const scroll = await page.evaluate(() => { const f = window.__perf.frames.slice(); window.__perf.frames = []; return f; });

  // Responsiveness: tap a body region in the body demo and a board in the modes demo.
  await page.evaluate(() => document.querySelector(".lp-section [data-region]")?.scrollIntoView({ block: "center" }));
  await page.waitForTimeout(400);
  await page.locator(".lp-section [data-region='left-shoulder']").first().click().catch(() => {});
  await page.locator(".modes-demo button", { hasText: "Yes / No" }).first().click().catch(() => {});
  await page.waitForTimeout(500);

  const p = await page.evaluate(() => window.__perf);
  const result = {
    label: LABEL, profile, browser: browser.version(), date: new Date().toISOString(),
    fcp: Math.round(p.fcp), lcp: Math.round(p.lcp), cls: +p.cls.toFixed(4),
    longTasks: { count: p.longtasks.length, totalMs: p.longtasks.reduce((a, [, d]) => a + d, 0), worst: Math.max(0, ...p.longtasks.map(([, d]) => d)) },
    openingFrames: stats(opening),
    scrollFrames: stats(scroll),
    scrollCpu: {
      wallSeconds: +wall.toFixed(2),
      taskSeconds: +(m1.TaskDuration - m0.TaskDuration).toFixed(2),
      scriptSeconds: +(m1.ScriptDuration - m0.ScriptDuration).toFixed(3),
      layoutSeconds: +(m1.LayoutDuration - m0.LayoutDuration).toFixed(3),
      styleSeconds: +(m1.RecalcStyleDuration - m0.RecalcStyleDuration).toFixed(3),
      mainThreadBusyPct: +(((m1.TaskDuration - m0.TaskDuration) / wall) * 100).toFixed(1),
    },
    jsHeapMB: +(m1.JSHeapUsedSize / 1048576).toFixed(1),
    slowEvents: p.events,
  };
  await ctx.close();
  await browser.close();
  return result;
}

const results = [];
for (const profile of ["desktop", "mobile"]) {
  const r = await run(profile);
  results.push(r);
  writeFileSync(`${OUT}/perf-${LABEL}-${profile}.json`, JSON.stringify(r, null, 2));
}
console.log(JSON.stringify(results, null, 2));
