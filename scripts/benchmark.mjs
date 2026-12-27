// Automated task benchmark for Kinig. Counts the taps a script needs for each task and the
// script's wall-clock time. This is NOT human performance data: a script never hesitates,
// misreads or mis-taps. Run against the production server: `npm run start`, then `node scripts/benchmark.mjs`.
import { chromium, devices } from "@playwright/test";
import { mkdirSync, writeFileSync } from "node:fs";

const BASE = process.env.BASE_URL ?? "http://localhost:3200";
const browser = await chromium.launch();
const results = [];

async function task(name, fn, { offline = false } = {}) {
  const context = await browser.newContext({ ...devices["Galaxy Tab S4"] ?? {}, viewport: { width: 1024, height: 768 } });
  const page = await context.newPage();
  await page.goto(`${BASE}/app`);
  await page.locator(".quick-yes").waitFor();
  if (offline) {
    await page.evaluate(async () => { await navigator.serviceWorker.ready; });
    await page.reload();
    await page.waitForFunction(() => !!navigator.serviceWorker.controller);
    await context.setOffline(true);
    await page.reload();
    await page.locator(".quick-yes").waitFor();
  }
  const taps = { patient: 0, caregiver: 0 };
  const tap = async (who, locator) => { await locator.click(); taps[who]++; };
  const t0 = performance.now();
  let ok = true, note = "";
  try { note = (await fn(page, tap)) ?? ""; } catch (e) { ok = false; note = String(e.message).split("\n")[0]; }
  results.push({ task: name, ok, patientTaps: taps.patient, caregiverTaps: taps.caregiver, scriptMs: Math.round(performance.now() - t0), note });
  await context.close();
}

const msg = (p) => p.getByTestId("message").innerText();

await task("1. Communicate thirst", async (p, tap) => {
  await tap("patient", p.getByRole("button", { name: "Thirst" }));
  await tap("patient", p.getByRole("button", { name: "I am thirsty." }));
  return msg(p);
});

await task("2. Discomfort in the left shoulder", async (p, tap) => {
  await tap("patient", p.getByRole("tab", { name: "Body" }));
  await tap("patient", p.getByRole("checkbox", { name: "Left shoulder" }));
  await tap("patient", p.locator(".bodyview").getByRole("button", { name: "Discomfort" }));
  await tap("patient", p.getByRole("button", { name: "Show my message" }));
  return msg(p);
});

await task("3. Request repositioning", async (p, tap) => {
  await tap("patient", p.getByRole("button", { name: "Position" }));
  await tap("patient", p.getByRole("button", { name: "Please help me change position." }));
  return msg(p);
});

await task("4. Confirm a caregiver question", async (p, tap) => {
  await tap("caregiver", p.getByRole("tab", { name: "Conversation" }));
  await tap("caregiver", p.getByRole("button", { name: "Are you comfortable?" }));
  await tap("patient", p.locator(".reply-yes"));
  await tap("patient", p.getByRole("button", { name: "Yes, that's right" }));
  return p.locator(".convo-log li").first().innerText();
});

await task("5. Correct a misunderstood message", async (p, tap) => {
  await tap("patient", p.getByRole("button", { name: "Thirst" }));
  await tap("patient", p.getByRole("button", { name: "I am thirsty." }));
  await tap("caregiver", p.getByRole("button", { name: "Check understanding" }));
  await tap("patient", p.locator(".loop .reply-clarify"));
  await tap("patient", p.getByRole("button", { name: "My mouth is dry." }));
  await tap("patient", p.locator(".loop .reply-yes"));
  return `${await msg(p)} + ${await p.getByTestId("clarification").innerText()} → ${await p.getByTestId("loop-state").innerText()}`;
});

await task("6. Change communication mode (to Yes/No)", async (p, tap) => {
  await tap("caregiver", p.getByRole("button", { name: "Caregiver" }));
  await tap("caregiver", p.locator(".care").getByRole("button", { name: /^Communication mode/ }));
  await tap("patient", p.getByRole("button", { name: /^Yes \/ No/ }));
  await tap("caregiver", p.getByRole("button", { name: "Done" }));
  return `${await p.locator(".tile-yesno").count()} answer tiles`;
});

await task("7. Communicate bilingually", async (p, tap) => {
  await tap("caregiver", p.getByRole("button", { name: "FIL", exact: true }));
  await tap("patient", p.getByRole("button", { name: "Sakit o hindi komportable" }));
  await tap("patient", p.getByRole("button", { name: "May masakit sa akin." }));
  return `${await msg(p)} / ${await p.getByTestId("bridge").innerText()}`;
});

await task("8. Use the board offline", async (p, tap) => {
  await tap("patient", p.getByRole("button", { name: "Thirst" }));
  await tap("patient", p.getByRole("button", { name: "I am thirsty." }));
  return `${await msg(p)} (offline: ${await p.locator(".offline").isVisible()})`;
}, { offline: true });

await task("9. Clear a shared-device session", async (p, tap) => {
  await p.locator(".quick-yes").click();
  await tap("caregiver", p.getByRole("button", { name: "Caregiver" }));
  await tap("caregiver", p.locator(".care").getByRole("button", { name: /^Clear session/ }));
  return msg(p);
});

await task("10. Location only (no sensation)", async (p, tap) => {
  await tap("patient", p.getByRole("tab", { name: "Body" }));
  await tap("patient", p.getByRole("checkbox", { name: "Left shoulder" }));
  await tap("patient", p.getByRole("button", { name: "Show my message" }));
  return msg(p);
});

await browser.close();
mkdirSync("evidence", { recursive: true });
const meta = { date: new Date().toISOString(), base: BASE, viewport: "1024x768", browser: "Chromium (Playwright)", kind: "automated script, not human testing" };
writeFileSync(process.env.OUT ?? "evidence/v2/benchmarks.json", JSON.stringify({ meta, results }, null, 2));
console.table(results);
