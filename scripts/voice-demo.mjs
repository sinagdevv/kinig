// Records what Filipino speech actually does on this machine, in real Microsoft Edge (headed),
// with the browser's speech components enabled as in a normal profile. Writes screenshots and a video
// to evidence/v2.1/voice/. It can confirm playback events, NOT that the audio was heard or understood.
import { chromium } from "@playwright/test";
import { mkdirSync, readdirSync, renameSync, rmSync, writeFileSync } from "node:fs";

const BASE = process.env.BASE_URL ?? "http://localhost:3200";
const OUT = "evidence/v2.1/voice";
mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({
  channel: "msedge", headless: false,
  ignoreDefaultArgs: ["--disable-component-extensions-with-background-pages", "--disable-extensions", "--disable-component-update", "--disable-background-networking"],
});
const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, recordVideo: { dir: `${OUT}/tmp`, size: { width: 1280, height: 800 } } });
await ctx.addInitScript(() => localStorage.setItem("kinig:prefs:v1", JSON.stringify({ lang: "fil" })));
const page = await ctx.newPage();
const log = [];
const status = async (label) => {
  const s = await page.locator(".speech-status").innerText().catch(() => "");
  log.push(`${label}: "${s}"`);
};
await page.goto(`${BASE}/app`);
await page.waitForTimeout(1500);
const voices = await page.evaluate(() => speechSynthesis.getVoices().filter((v) => /^(fil|tl)/i.test(v.lang)).map((v) => `${v.lang} ${v.name} local=${v.localService}`));
log.push(`Filipino voices visible to the page: ${voices.join("; ") || "none"}`);

// 1. Default (privacy): Filipino exists only online, so nothing is spoken.
await page.getByRole("tab", { name: "Katawan" }).click();
await page.getByRole("checkbox", { name: "Kaliwang balikat" }).click();
await page.locator(".bodyview").getByRole("button", { name: "Sakit", exact: true }).click();
await page.getByRole("button", { name: "Ipakita ang mensahe ko" }).click();
await page.locator(".btn-speak").click();
await page.waitForTimeout(2500);
await status("Default settings, Speak");
await page.screenshot({ path: `${OUT}/01-default-online-only.png` });

// 2. Voice settings show availability honestly.
await page.getByRole("button", { name: "Tagapag-alaga" }).click();
await page.locator(".care").getByRole("button", { name: /^Mga setting ng accessibility/ }).click();
await page.waitForTimeout(2500);
await page.locator("#voice-h").scrollIntoViewIfNeeded();
await page.screenshot({ path: `${OUT}/02-voice-settings-default.png` });
log.push(`Availability panel: ${(await page.getByTestId("voice-availability").innerText()).replace(/\n/g, " | ")}`);

// 3. Caregiver explicitly allows online voices; Speak again.
await page.getByLabel("Payagan ang online na boses").check();
await page.waitForTimeout(2500);
log.push(`Availability after allowing online: ${(await page.getByTestId("voice-availability").innerText()).replace(/\n/g, " | ")}`);
await page.screenshot({ path: `${OUT}/03-voice-settings-online-allowed.png` });
await page.getByRole("button", { name: "Tapos", exact: true }).click();
await page.locator(".btn-speak").click();
await page.waitForTimeout(800);
await status("Online allowed, during Speak");
await page.screenshot({ path: `${OUT}/04-speaking-online-voice.png` });
await page.waitForTimeout(4000);
await status("Online allowed, after Speak");

await ctx.close();
await browser.close();
const [v] = readdirSync(`${OUT}/tmp`);
renameSync(`${OUT}/tmp/${v}`, `${OUT}/filipino-playback-edge.webm`);
rmSync(`${OUT}/tmp`, { recursive: true });
writeFileSync(`${OUT}/observations.txt`, log.join("\n") + "\nAudible output and intelligibility: NOT verified (no human listened during this automated run).\n");
console.log(log.join("\n"));
