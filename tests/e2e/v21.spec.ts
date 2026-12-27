import { expect, test, type Page, type Route } from "@playwright/test";

const message = (page: Page) => page.getByTestId("message");

type V = { lang: string; name: string; localService: boolean };

/** Fake speechSynthesis: voices arrive in batches; utterances end after `endMs` (or never, if null). */
async function stubSpeech(page: Page, batches: { at: number; voices: V[] }[], endMs: number | null = 50) {
  await page.addInitScript(({ batches, endMs }) => {
    const w = window as unknown as Record<string, unknown>;
    const log = { spoken: [] as string[], voice: [] as string[], cancels: 0, speaks: 0, active: 0, maxActive: 0 };
    w.__speech = log;
    let voices: V[] = [];
    const listeners = new Set<() => void>();
    for (const b of batches) setTimeout(() => { voices = b.voices; listeners.forEach((l) => l()); }, b.at);
    class U { text: string; voice: V | null = null; lang = ""; rate = 1; onstart?: () => void; onend?: () => void; onerror?: (e: { error: string }) => void; constructor(t: string) { this.text = t; } }
    Object.defineProperty(window, "SpeechSynthesisUtterance", { value: U });
    let current: U | null = null;
    Object.defineProperty(window, "speechSynthesis", {
      value: {
        getVoices: () => voices,
        addEventListener: (_: string, l: () => void) => listeners.add(l),
        removeEventListener: (_: string, l: () => void) => listeners.delete(l),
        cancel: () => { log.cancels++; if (current) { const c = current; current = null; log.active = 0; c.onerror?.({ error: "canceled" }); } },
        speak: (u: U) => {
          log.speaks++; log.spoken.push(u.text); log.voice.push(u.voice?.name ?? "");
          current = u; log.active++; log.maxActive = Math.max(log.maxActive, log.active);
          setTimeout(() => u.onstart?.(), 5);
          if (endMs !== null) setTimeout(() => { if (current === u) { current = null; log.active--; u.onend?.(); } }, endMs);
        },
      },
    });
  }, { batches, endMs });
}

const speechLog = (page: Page) => page.evaluate(() => (window as unknown as { __speech: { spoken: string[]; voice: string[]; cancels: number; speaks: number; maxActive: number } }).__speech);

/** A short silent WAV, generated in the test. Test fixture only: never shipped. */
function silentWav(seconds = 0.3) {
  const rate = 8000, n = Math.round(rate * seconds), b = Buffer.alloc(44 + n);
  b.write("RIFF", 0); b.writeUInt32LE(36 + n, 4); b.write("WAVE", 8); b.write("fmt ", 12);
  b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(rate, 24);
  b.writeUInt32LE(rate, 28); b.writeUInt16LE(1, 32); b.writeUInt16LE(8, 34); b.write("data", 36); b.writeUInt32LE(n, 40);
  b.fill(128, 44);
  return b;
}

async function testManifest(page: Page, entries: object[], audio: (r: Route) => Promise<void>) {
  await page.route("**/voice/manifest.json", (r) => r.fulfill({ json: { version: "test", voice: { source: "TEST FIXTURE", licence: null }, entries } }));
  await page.route("**/voice/fil/**", audio);
}

const FIL_LOCAL: V = { lang: "fil-PH", name: "Test Filipino (local)", localService: true };
const FIL_ONLINE: V = { lang: "fil-PH", name: "Test Filipino (online)", localService: false };
const EN_LOCAL: V = { lang: "en-US", name: "Test English", localService: true };

async function openFil(page: Page, prefs: Record<string, unknown> = {}, expectVoice = true) {
  await page.addInitScript((p) => localStorage.setItem("kinig:prefs:v1", JSON.stringify({ lang: "fil", ...p })), prefs);
  await page.goto("/app");
  await page.locator(".quick-yes").click();
  await expect(message(page)).toHaveText("Oo.");
  // Speak is only offered once a usable voice or recording has been detected.
  if (expectVoice) await expect(page.locator(".btn-speak")).toContainText("Bigkasin", { timeout: 5000 });
}

test.describe("device voices", () => {
  test("late initialisation: waits for voices instead of giving up", async ({ page }) => {
    await stubSpeech(page, [{ at: 400, voices: [EN_LOCAL, FIL_LOCAL] }]);
    await openFil(page);
    await page.locator(".btn-speak").click();
    await expect(page.locator(".speech-status")).toHaveText("Nabigkas na.");
    const log = await speechLog(page);
    expect(log.spoken).toEqual(["Oo."]);
    expect(log.voice).toEqual(["Test Filipino (local)"]);
  });

  test("voices in two batches: a later online Filipino voice is found, but only used if allowed", async ({ page }) => {
    await stubSpeech(page, [{ at: 50, voices: [EN_LOCAL] }, { at: 500, voices: [EN_LOCAL, FIL_ONLINE] }]);
    await openFil(page, {}, false);
    await expect(page.getByTestId("voice-note")).toContainText("Online na boses lang", { timeout: 5000 });
    await expect(page.locator(".btn-speak")).toContainText("Ipakita nang malaki");
    expect((await speechLog(page)).spoken).toEqual([]);
  });

  test("online Filipino voice used when the caregiver allowed it", async ({ page }) => {
    await stubSpeech(page, [{ at: 50, voices: [EN_LOCAL] }, { at: 500, voices: [EN_LOCAL, FIL_ONLINE] }]);
    await openFil(page, { onlineVoice: true });
    await page.locator(".btn-speak").click();
    await expect(page.locator(".speech-status")).toHaveText("Nabigkas na.");
    expect((await speechLog(page)).voice).toEqual(["Test Filipino (online)"]);
  });

  test("no Filipino voice at all: never reads Filipino with an English voice", async ({ page }) => {
    await stubSpeech(page, [{ at: 0, voices: [EN_LOCAL] }]);
    await openFil(page, {}, false);
    await expect(page.getByTestId("voice-note")).toContainText("Walang boses na Filipino", { timeout: 5000 });
    await expect(page.locator(".btn-speak")).toContainText("Ipakita nang malaki");
    await page.locator(".btn-speak").click();
    await expect(page.getByTestId("showlarge-text")).toHaveText("Oo.");
    expect((await speechLog(page)).spoken).toEqual([]);
  });
});

test.describe("bundled recordings", () => {
  test("an exact recording is preferred over the device voice", async ({ page }) => {
    await stubSpeech(page, [{ at: 0, voices: [FIL_LOCAL] }]);
    let served = 0;
    await testManifest(page, [{ id: "yes", lang: "fil", text: "Oo.", src: "/voice/fil/yes.mp3", status: "needs-review", provenance: "test", review: "" }],
      (r) => { served++; return r.fulfill({ body: silentWav(), contentType: "audio/wav" }); });
    await openFil(page);
    await page.locator(".btn-speak").click();
    await expect(page.locator(".speech-status")).toHaveText("Nabigkas na.", { timeout: 5000 });
    expect(served).toBe(1);
    expect((await speechLog(page)).spoken).toEqual([]);
  });

  test("a recording whose text differs from the screen is never played", async ({ page }) => {
    await stubSpeech(page, [{ at: 0, voices: [FIL_LOCAL] }]);
    let served = 0;
    await testManifest(page, [{ id: "yes", lang: "fil", text: "Oo po.", src: "/voice/fil/yes.mp3", status: "needs-review", provenance: "test", review: "" }],
      (r) => { served++; return r.fulfill({ body: silentWav(), contentType: "audio/wav" }); });
    await openFil(page);
    await page.locator(".btn-speak").click();
    await expect(page.locator(".speech-status")).toHaveText("Nabigkas na.");
    expect(served).toBe(0);
    expect((await speechLog(page)).spoken).toEqual(["Oo."]);
  });

  test("a missing or broken recording falls back to the device voice", async ({ page }) => {
    await stubSpeech(page, [{ at: 0, voices: [FIL_LOCAL] }]);
    await testManifest(page, [{ id: "yes", lang: "fil", text: "Oo.", src: "/voice/fil/yes.mp3", status: "needs-review", provenance: "test", review: "" }],
      (r) => r.fulfill({ status: 404, body: "" }));
    await openFil(page);
    await page.locator(".btn-speak").click();
    await expect(page.locator(".speech-status")).toHaveText("Nabigkas na.");
    expect((await speechLog(page)).spoken).toEqual(["Oo."]);
  });

  test("the shipped manifest claims no audio that does not exist", async ({ request }) => {
    const m = await (await request.get("/voice/manifest.json")).json();
    for (const e of m.entries.filter((x: { src: string | null }) => x.src)) {
      expect((await request.get(e.src)).status(), e.id).toBe(200);
    }
  });
});

test.describe("playback control", () => {
  test("stop, replay, no overlapping speech", async ({ page }) => {
    await stubSpeech(page, [{ at: 0, voices: [FIL_LOCAL] }], null);
    await openFil(page);
    await page.locator(".btn-speak").click();
    await expect(page.getByRole("button", { name: "Itigil" })).toBeVisible();
    await page.getByRole("button", { name: "Itigil" }).click();
    await expect(page.locator(".btn-speak")).toContainText("Bigkasin");
    await page.locator(".btn-speak").click();
    await page.getByRole("button", { name: "Itigil" }).click();
    await page.locator(".btn-speak").click();
    const log = await speechLog(page);
    expect(log.speaks).toBe(2 + 0 + 1);
    expect(log.maxActive).toBe(1);
  });

  test("clearing the message or the session stops speech", async ({ page }) => {
    await stubSpeech(page, [{ at: 0, voices: [FIL_LOCAL] }], null);
    await openFil(page);
    await page.locator(".btn-speak").click();
    await expect(page.locator(".speech-status")).toHaveText("Binibigkas ng boses ng device…");
    const before = (await speechLog(page)).cancels;
    await page.getByRole("button", { name: "Tagapag-alaga" }).click();
    await page.locator(".care").getByRole("button", { name: /^Burahin ang session/ }).click();
    expect((await speechLog(page)).cancels).toBeGreaterThan(before);
    await expect(message(page)).toHaveText("Pumili ng mensahe sa ibaba.");
  });

  test("voice settings show honest availability and a harmless sample", async ({ page }) => {
    await stubSpeech(page, [{ at: 0, voices: [EN_LOCAL] }]);
    await page.addInitScript(() => localStorage.setItem("kinig:prefs:v1", JSON.stringify({ lang: "fil" })));
    await page.goto("/app");
    await page.getByRole("button", { name: "Tagapag-alaga" }).click();
    await page.locator(".care").getByRole("button", { name: /^Mga setting ng accessibility/ }).click();
    const panel = page.getByTestId("voice-availability");
    await expect(panel).toContainText(/0 \/ \d+/);
    await expect(panel).toContainText("Wala para sa wikang ito");
    await page.getByRole("button", { name: /Patugtugin ang halimbawa/ }).click();
    await expect(page.locator(".settings [role=status]").last()).toContainText("Walang boses");
  });
});

test.describe("landing motion", () => {
  test("native scrolling is not hijacked", async ({ page }) => {
    test.skip(test.info().project.name !== "desktop", "wheel input");
    await page.addInitScript(() => sessionStorage.setItem("kinig:intro", "1"));
    await page.goto("/");
    await page.mouse.move(600, 400);
    await page.mouse.wheel(0, 900);
    await expect.poll(() => page.evaluate(() => scrollY), { timeout: 3000 }).toBeGreaterThan(700);
  });

  test("anchors scroll to the Loop; sections reveal; Open Kinig stays reachable", async ({ page }) => {
    await page.addInitScript(() => sessionStorage.setItem("kinig:intro", "1"));
    await page.goto("/");
    await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "How it works" }).click();
    await expect(page).toHaveURL(/#loop$/);
    await expect(page.locator("#loop .lp-head")).toHaveClass(/is-in/);
    await expect(page.locator("#loop")).toBeInViewport();
    await expect(page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Open Kinig" })).toBeInViewport();
  });

  test("reduced motion: no reveal or parallax, everything visible", async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: "reduce" });
    const page = await ctx.newPage();
    await page.goto("/");
    await expect(page.locator("html")).not.toHaveClass(/motion-ok/);
    const op = await page.locator("[data-reveal]").first().evaluate((el) => getComputedStyle(el).opacity);
    expect(op).toBe("1");
    await ctx.close();
  });

  test("the bedside app has no landing motion", async ({ page }) => {
    await page.goto("/app");
    await expect(page.locator("html")).not.toHaveClass(/motion-ok/);
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe("auto");
    expect(await page.locator("[data-reveal], [data-parallax]").count()).toBe(0);
  });
});
