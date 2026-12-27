// Captures evidence screenshots and a silent walkthrough video of the demo flow.
// Run against the production server: `npm run start`, then `node scripts/evidence.mjs`.
import { chromium, devices } from "@playwright/test";
import { mkdirSync, readdirSync, renameSync, rmSync } from "node:fs";

const BASE = process.env.BASE_URL ?? "http://localhost:3200";
const SHOTS = "evidence/v2/screenshots";
const REC = "evidence/v2/recordings";
mkdirSync(SHOTS, { recursive: true });
mkdirSync(REC, { recursive: true });
const browser = await chromium.launch({ slowMo: 350 });

// ---- Walkthrough video (1280x800), follows docs/DEMO.md ----
const tmp = `${REC}/tmp`;
const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, recordVideo: { dir: tmp, size: { width: 1280, height: 800 } } });
const p = await ctx.newPage();
const pause = (ms = 900) => p.waitForTimeout(ms);
await p.goto(BASE); await pause(4800);
await p.screenshot({ path: `${SHOTS}/00-landing-after-intro.png` });
await p.getByRole("link", { name: "Open Kinig" }).first().click(); await pause();
await p.getByRole("button", { name: "FIL", exact: true }).click();
await p.getByRole("tab", { name: "Katawan" }).click(); await pause();
await p.getByRole("checkbox", { name: "Kaliwang balikat" }).click();
await p.locator(".bodyview").getByRole("button", { name: "Sakit", exact: true }).click();
await p.getByRole("button", { name: "Ipakita ang mensahe ko" }).click(); await pause(1500);
await p.screenshot({ path: `${SHOTS}/01-bilingual-body-message.png` });
await p.getByRole("button", { name: "Tiyakin ang pagkaunawa" }).click();
await p.getByLabel("Naintindihan ng tagapag-alaga (hindi kailangan)").fill("Masakit ang kanang balikat mo");
await pause(1500);
await p.screenshot({ path: `${SHOTS}/02-loop-checking.png` });
await p.locator(".loop .reply-clarify").click(); await pause();
await p.getByRole("tab", { name: "Makipag-usap" }).click();
await p.getByRole("button", { name: "Bumuo" }).click();
await p.getByRole("button", { name: "Nararamdaman ko" }).click();
await p.getByRole("button", { name: "Nahihilo" }).click();
await p.getByRole("button", { name: "Gamitin ang pangungusap" }).click(); await pause(1500);
await p.evaluate(() => scrollTo(0, 0));
await p.screenshot({ path: `${SHOTS}/03-loop-clarified.png` });
await p.locator(".loop .reply-yes").click(); await pause(1500);
await p.screenshot({ path: `${SHOTS}/04-loop-confirmed.png` });
await p.getByRole("button", { name: "Tagapag-alaga" }).click(); await pause();
await p.screenshot({ path: `${SHOTS}/05a-caregiver-panel.png` });
await p.locator(".care").getByRole("button", { name: /^Paraan ng pakikipag-usap/ }).click(); await pause();
await p.screenshot({ path: `${SHOTS}/05-modes.png` });
await p.getByRole("button", { name: /^Oo \/ Hindi/ }).click();
await p.getByRole("button", { name: /^Malaking display/ }).click();
await p.getByRole("button", { name: "Tapos" }).click(); await pause(1200);
await p.screenshot({ path: `${SHOTS}/06-yesno-large.png` });
await p.getByRole("button", { name: "Tagapag-alaga" }).click();
await p.locator(".care").getByRole("button", { name: /^Communication passport/ }).click();
await p.getByRole("button", { name: "Pagtango o pag-iling" }).click();
await p.getByLabel("Bigyan ako ng dagdag na oras sumagot").check();
await p.getByLabel("Isang tanong lang bawat pagkakataon").check(); await pause();
await p.getByRole("button", { name: "Ipakita ang card" }).click(); await pause(1500);
await p.screenshot({ path: `${SHOTS}/07-passport-card.png` });
await p.getByRole("button", { name: "Isara" }).click();
await p.getByRole("button", { name: "Tapos" }).click();
await p.getByRole("button", { name: "Tagapag-alaga" }).click();
await p.locator(".care").getByRole("button", { name: /^Burahin ang session/ }).click(); await pause(1500);
await p.screenshot({ path: `${SHOTS}/08-session-cleared.png` });
await ctx.close();
const [video] = readdirSync(tmp);
renameSync(`${tmp}/${video}`, `${REC}/walkthrough-1280x800.webm`);
rmSync(tmp, { recursive: true });

// ---- Static screenshots ----
const views = [
  ["09-landing-1440", { viewport: { width: 1440, height: 900 } }, "/", true],
  ["10-landing-390", { ...devices["iPhone 13"] }, "/", true],
  ["11-board-390", { ...devices["Pixel 7"] }, "/app", false],
  ["12-board-tablet-landscape", { viewport: { width: 1194, height: 834 } }, "/app", false],
  ["13-print-board", { viewport: { width: 1280, height: 900 } }, "/print", true],
  ["16-research", { viewport: { width: 1280, height: 900 } }, "/research", false],
  ["17-board-tablet-portrait", { viewport: { width: 820, height: 1180 } }, "/app", false],
];
for (const [name, opts, path, full] of views) {
  const c = await browser.newContext(opts);
  const pg = await c.newPage();
  await pg.goto(BASE + path); await pg.waitForTimeout(path === "/" ? 5200 : 3200);
  await pg.screenshot({ path: `${SHOTS}/${name}.png`, fullPage: full });
  await c.close();
}

// Body front and back, patient's left shoulder selected.
const c = await browser.newContext({ viewport: { width: 1194, height: 834 } });
const pg = await c.newPage();
await pg.goto(`${BASE}/app`);
await pg.getByRole("tab", { name: "Body" }).click();
await pg.getByRole("checkbox", { name: "Left shoulder" }).click();
await pg.getByTestId("figure").screenshot({ path: `${SHOTS}/14-body-front-left-shoulder.png` });
await pg.getByRole("button", { name: "Back", exact: true }).click();
await pg.getByTestId("figure").screenshot({ path: `${SHOTS}/15-body-back-left-shoulder.png` });
await c.close();

await browser.close();
console.log("evidence written");
