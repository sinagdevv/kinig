import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

async function skipIntro(page: Page) {
  const skip = page.getByTestId("intro-skip");
  if (await skip.isVisible()) await skip.click();
}


async function care(page: Page, name: string) {
  await page.getByRole("button", { name: /^(Caregiver|Tagapag-alaga)$/ }).click();
  await page.locator(".care").getByRole("button", { name: new RegExp("^" + name) }).click();
}


const message = (page: Page) => page.getByTestId("message");

async function openApp(page: Page, prefs?: Record<string, unknown>) {
  if (prefs) {
    await page.addInitScript((p) => localStorage.setItem("kinig:prefs:v1", JSON.stringify(p)), prefs);
  }
  await page.goto("/app");
  await expect(page.getByRole("button", { name: "Pain or discomfort" })).toBeVisible();
}

test.describe("communication board", () => {
  test("a phrase stays on screen until cleared", async ({ page }) => {
    await openApp(page);
    await page.getByRole("button", { name: "Pain or discomfort" }).click();
    await page.getByRole("button", { name: "I am in pain." }).click();
    await expect(message(page)).toHaveText("I am in pain.");
    await page.waitForTimeout(1500);
    await expect(message(page)).toHaveText("I am in pain.");
    await page.getByRole("button", { name: "Show large" }).click();
    await expect(page.getByTestId("showlarge-text")).toHaveText("I am in pain.");
    await page.getByRole("button", { name: "Close" }).click();
    await page.locator(".message").getByRole("button", { name: "Clear" }).click();
    await expect(message(page)).toHaveText("Choose a message below.");
  });

  test("breathing difficulty shows the nurse-call reminder and claims no alert", async ({ page }) => {
    await openApp(page);
    await page.getByRole("button", { name: "Assistance" }).click();
    await page.getByRole("button", { name: "It is hard to breathe." }).click();
    await expect(page.locator(".urgent-note")).toContainText("does not alert anyone");
    await expect(page.locator("body")).not.toContainText(/nurse (has been )?notified/i);
  });

  test("quick answers are one tap", async ({ page }) => {
    await openApp(page);
    await page.locator(".quick-yes").click();
    await expect(message(page)).toHaveText("Yes.");
  });

  test("sentence builder composes exactly what was picked", async ({ page }) => {
    await openApp(page);
    await page.getByRole("button", { name: "Build" }).click();
    await page.getByRole("button", { name: "I feel" }).click();
    await page.getByRole("button", { name: "Pain", exact: true }).click();
    await page.getByRole("button", { name: "Left upper arm" }).click();
    await expect(page.getByTestId("built")).toHaveText("I feel pain in my left upper arm.");
    await page.getByRole("button", { name: "Undo" }).click();
    await expect(page.getByTestId("built")).toHaveText("I feel pain.");
    await page.getByRole("button", { name: "Use this sentence" }).click();
    await expect(message(page)).toHaveText("I feel pain.");
  });

  test("typed text is kept exactly, in either language", async ({ page }) => {
    await openApp(page);
    await page.getByRole("button", { name: "Type", exact: true }).click();
    await page.getByLabel("Type your message").fill("Gusto ko si Lola");
    await page.getByRole("button", { name: "Use this text" }).click();
    await expect(message(page)).toHaveText("Gusto ko si Lola");
    await page.getByRole("button", { name: "FIL", exact: true }).click();
    await expect(message(page)).toHaveText("Gusto ko si Lola");
  });

  test("assisted selection asks before showing", async ({ page }) => {
    await openApp(page, { assisted: true });
    await page.locator(".quick-no").click();
    await expect(page.getByText("Is this what you want to say?")).toBeVisible();
    await expect(message(page)).toHaveText("Choose a message below.");
    await page.getByRole("button", { name: "Yes, show it" }).click();
    await expect(message(page)).toHaveText("No.");
  });

  test("simplified mode shows six large choices", async ({ page }) => {
    // v1.0 preference format; must still be honoured.
    await page.addInitScript(() => localStorage.setItem("kinig:prefs:v1", JSON.stringify({ simple: true })));
    await page.goto("/app");
    await expect(page.locator(".tile-simple")).toHaveCount(6);
    const box = await page.locator(".tile-simple").first().boundingBox();
    expect(box!.height).toBeGreaterThanOrEqual(88);
  });
});

test.describe("body", () => {
  test("left and right are always the patient's own", async ({ page }) => {
    await openApp(page);
    await page.getByRole("tab", { name: "Body" }).click();
    const fig = await page.getByTestId("figure").boundingBox();
    const mid = fig!.x + fig!.width / 2;
    const x = async (id: string) => {
      const b = await page.locator(`[data-region="${id}"]`).boundingBox();
      return b!.x + b!.width / 2;
    };
    // Front view: the patient faces the viewer, so their left hand is on the viewer's right.
    expect(await x("left-hand")).toBeGreaterThan(mid);
    expect(await x("right-hand")).toBeLessThan(mid);
    await page.getByRole("button", { name: "Back", exact: true }).click();
    expect(await x("left-hand")).toBeLessThan(mid);
    expect(await x("right-hand")).toBeGreaterThan(mid);
  });

  test("summary states only what was selected", async ({ page }) => {
    await openApp(page);
    await page.getByRole("tab", { name: "Body" }).click();
    await page.getByRole("checkbox", { name: "Left shoulder" }).click();
    await expect(page.getByTestId("body-summary")).toHaveText("The patient selected: left shoulder. No sensation selected.");
    await page.locator(".bodyview").getByRole("button", { name: "Discomfort" }).click();
    await expect(page.getByTestId("body-summary")).toHaveText("The patient indicated discomfort in the left shoulder.");
    await page.getByRole("button", { name: /Add a number/ }).click();
    await page.getByRole("button", { name: "7", exact: true }).click();
    await page.getByRole("button", { name: "Show my message" }).click();
    await expect(message(page)).toHaveText("I feel discomfort in my left shoulder. Intensity: 7 out of 10.");
  });

  test("list alternative selects the same regions, by keyboard", async ({ page }) => {
    await openApp(page);
    await page.getByRole("tab", { name: "Body" }).click();
    await page.getByRole("button", { name: "List" }).click();
    const item = page.locator(".region-list").getByRole("button", { name: "Lower back" });
    await item.focus();
    await page.keyboard.press("Enter");
    await expect(item).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByTestId("body-summary")).toContainText("lower back");
  });
});

test.describe("conversation", () => {
  test("answer needs the patient's confirmation and is not called a finding", async ({ page }) => {
    await openApp(page);
    await page.getByRole("tab", { name: "Conversation" }).click();
    await page.getByRole("button", { name: "Are you comfortable?" }).click();
    await expect(page.getByTestId("question")).toHaveText("Are you comfortable?");
    await page.locator(".reply-no").click();
    await expect(page.getByText("Is that right?")).toBeVisible();
    await page.getByRole("button", { name: "Yes, that's right" }).click();
    const log = page.locator(".convo-log");
    await expect(log).toContainText("Confirmed by the patient");
    await expect(log).toContainText("It is not a clinical finding");
    await expect(page.locator("body")).not.toContainText(/verified/i);
  });

  test("caregiver can ask a custom question; 'something else' opens the board", async ({ page }) => {
    await openApp(page);
    await page.getByRole("tab", { name: "Conversation" }).click();
    await page.getByLabel("Or write your own question").fill("Is the room too cold?");
    await page.getByRole("button", { name: "Ask" }).click();
    await expect(page.getByTestId("question")).toHaveText("Is the room too cold?");
    await page.locator(".reply-other").click();
    await expect(page.getByRole("tab", { name: "Communicate" })).toHaveAttribute("aria-selected", "true");
    await expect(message(page)).toHaveText("I want to say something else.");
  });
});

test.describe("language", () => {
  test("Filipino switches interface and the current message", async ({ page }) => {
    await openApp(page);
    await page.getByRole("button", { name: "Thirst" }).click();
    await page.getByRole("button", { name: "I am thirsty." }).click();
    await page.getByRole("button", { name: "FIL", exact: true }).click();
    await expect(message(page)).toHaveText("Nauuhaw ako.");
    await expect(page.getByRole("tab", { name: "Katawan" })).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("lang", "fil");
    await page.reload();
    await expect(page.getByRole("tab", { name: "Katawan" })).toBeVisible();
  });
});

test.describe("speech", () => {
  test("missing Filipino voice is reported, not faked", async ({ page }) => {
    await page.addInitScript(() => {
      const spoken: string[] = [];
      (window as unknown as { __spoken: string[] }).__spoken = spoken;
      // Chromium only accepts real SpeechSynthesisVoice objects, so stub the utterance too.
      class FakeUtterance {
        text: string; voice: unknown = null; lang = ""; rate = 1;
        onstart?: () => void; onend?: () => void; onerror?: () => void;
        constructor(t: string) { this.text = t; }
      }
      Object.defineProperty(window, "SpeechSynthesisUtterance", { value: FakeUtterance });
      Object.defineProperty(window, "speechSynthesis", {
        value: {
          getVoices: () => [{ lang: "en-US", name: "Test English", localService: true }],
          speak: (u: FakeUtterance) => {
            spoken.push(u.text);
            setTimeout(() => u.onstart?.(), 10);
            setTimeout(() => u.onend?.(), 30);
          },
          cancel: () => {},
          addEventListener: () => {},
        },
      });
    });
    await openApp(page);
    await page.locator(".quick-yes").click();
    await page.getByRole("button", { name: "Speak", exact: true }).click();
    await expect(page.locator(".speech-status")).toHaveText("Spoken aloud.");
    await page.getByRole("button", { name: "FIL", exact: true }).click();
    // No Filipino voice: Speak is not offered; the same position shows the text large instead.
    await expect(page.locator(".btn-speak")).toContainText("Ipakita nang malaki");
    await expect(page.getByTestId("voice-note")).toContainText("Walang boses na Filipino");
    const spoken = await page.evaluate(() => (window as unknown as { __spoken: string[] }).__spoken);
    expect(spoken).toEqual(["Yes."]);
  });

  test("no speech support falls back to text", async ({ page }) => {
    await page.addInitScript(() => { delete (window as { speechSynthesis?: unknown }).speechSynthesis; });
    await openApp(page);
    await page.locator(".quick-yes").click();
    await expect(page.getByRole("button", { name: "Speak", exact: true })).toHaveCount(0);
    await expect(page.locator(".btn-speak")).toContainText("Show large");
    await expect(page.getByTestId("voice-note")).toContainText(/Show the text instead/);
  });
});

test.describe("single-switch scanning", () => {
  test("highlights in turn; Space selects; Esc pauses", async ({ page }) => {
    await openApp(page, { scan: true, scanMs: 1000 });
    await expect(page.getByRole("region", { name: "Single-switch scanning" })).toBeVisible();
    await expect(page.locator(".quick-yes.scan-on")).toBeVisible({ timeout: 15_000 });
    await page.keyboard.press("Space");
    await expect(message(page)).toHaveText("Yes.");
    await page.keyboard.press("Escape");
    await expect(page.locator(".scanbar-label")).toHaveText("Paused. Press Space to resume.");
    await page.keyboard.press("Space");
    await expect(page.locator(".scanbar-label")).toHaveText("Scanning");
    await page.getByRole("button", { name: "Stop scanning" }).click();
    await expect(page.locator(".scan-on")).toHaveCount(0);
  });
});

test.describe("shared device", () => {
  test("clear session wipes communication but keeps preferences", async ({ page }) => {
    await openApp(page);
    await page.getByRole("button", { name: "FIL", exact: true }).click();
    await page.locator(".quick-yes").click();
    await page.getByRole("tab", { name: "Katawan" }).click();
    await page.getByRole("checkbox", { name: "Kaliwang balikat" }).click();
    await care(page, "Burahin ang session");
    await expect(message(page)).toHaveText("Pumili ng mensahe sa ibaba.");
    await expect(page.getByRole("checkbox", { name: "Kaliwang balikat" })).toHaveAttribute("aria-checked", "false");
    await expect(page.getByRole("tab", { name: "Katawan" })).toBeVisible();
    const stored = await page.evaluate(() => JSON.stringify(localStorage));
    expect(stored).not.toContain("Oo");
  });

  test("demo scenario C is temporary; reset restores normal board", async ({ page }) => {
    await openApp(page);
    await care(page, "Accessibility settings");
    await page.getByRole("button", { name: /^C\./ }).click();
    await expect(page.locator(".tile-yesno")).toHaveCount(4);
    await expect(page.locator(".demo-banner")).toContainText("Fictional demo");
    await page.locator(".demo-banner").getByRole("button", { name: "Reset demo" }).click();
    await expect(page.locator(".tile-yesno")).toHaveCount(0);
    await expect(page.locator(".tile").first()).toBeVisible();
    const prefs = await page.evaluate(() => localStorage.getItem("kinig:prefs:v1"));
    expect(prefs ?? "").not.toContain('"yesno"');
  });

  test("nothing the patient says leaves the browser", async ({ page, baseURL }) => {
    const requests: { url: string; method: string; body: string | null }[] = [];
    page.on("request", (r) => requests.push({ url: r.url(), method: r.method(), body: r.postData() }));
    await openApp(page);
    await page.getByRole("button", { name: "Type", exact: true }).click();
    await page.getByLabel("Type your message").fill("SECRET-PHRASE-123");
    await page.getByRole("button", { name: "Use this text" }).click();
    await page.getByRole("tab", { name: "Body" }).click();
    await page.getByRole("checkbox", { name: "Chest" }).click();
    await page.getByRole("tab", { name: "Conversation" }).click();
    await page.getByRole("button", { name: "Are you in pain?" }).click();
    await page.locator(".reply-yes").click();
    await page.waitForTimeout(500);
    for (const r of requests) {
      expect(new URL(r.url).origin, r.url).toBe(new URL(baseURL!).origin);
      expect(r.method).toBe("GET");
      expect(r.url).not.toContain("SECRET");
    }
  });
});

test.describe("keyboard", () => {
  test("board and tabs work without a pointer", async ({ page }) => {
    await openApp(page);
    await page.getByRole("tab", { name: "Communicate" }).focus();
    await page.keyboard.press("ArrowRight");
    await expect(page.getByRole("tab", { name: "Body" })).toBeFocused();
    await expect(page.getByRole("tab", { name: "Body" })).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("ArrowLeft");
    await page.getByRole("button", { name: "Rest" }).focus();
    await page.keyboard.press("Enter");
    await page.getByRole("button", { name: "I am tired." }).focus();
    await page.keyboard.press("Enter");
    await expect(message(page)).toHaveText("I am tired.");
  });
});

test.describe("landing", () => {
  test("Open Kinig opens a usable board immediately", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Care begins with listening.");
    await skipIntro(page);
    await page.getByRole("link", { name: "Open Kinig" }).first().click();
    await expect(page).toHaveURL(/\/app$/);
    await page.locator(".quick-yes").click();
    await expect(message(page)).toHaveText("Yes.");
  });

  test("landing is four short sections and states the online-voice exception", async ({ page }) => {
    await page.goto("/");
    await skipIntro(page);
    await expect(page.locator("main > section")).toHaveCount(4);
    await expect(page.locator(".lp-hero")).toContainText("online voices are off by default");
    await expect(page.locator("body")).not.toContainText(/nothing .* leaves the device/i);
  });
});

test.describe("accessibility scans", () => {
  const scan = async (page: Page) => {
    const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    expect(r.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(" | ")}`)).toEqual([]);
  };
  test("landing (during and after the opening)", async ({ page }) => {
    await page.goto("/");
    // During the opening only the overlay, skip button, nav and hero are on screen.
    const r = await new AxeBuilder({ page }).include(".intro-skip").include(".lp-nav").include(".lp-hero")
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    expect(r.violations.map((v) => v.id)).toEqual([]);
    await page.getByTestId("intro-skip").click();
    // Scroll through like a visitor so every section has revealed, then scan the whole page.
    const h = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < h; y += 500) { await page.evaluate((v) => scrollTo(0, v), y); await page.waitForTimeout(120); }
    await page.waitForTimeout(900);
    await scan(page);
  });
  test("research page", async ({ page }) => { await page.goto("/research"); await scan(page); });
  test("print board", async ({ page }) => { await page.goto("/print"); await scan(page); });
  test("app, every tab, settings, high contrast", async ({ page }) => {
    await openApp(page);
    await scan(page);
    await page.getByRole("button", { name: "Build" }).click();
    await page.getByRole("button", { name: "I feel" }).click();
    await scan(page);
    await page.getByRole("tab", { name: "Body" }).click();
    await scan(page);
    await page.getByRole("tab", { name: "Conversation" }).click();
    await page.getByRole("button", { name: "Did you understand?" }).click();
    await scan(page);
    await care(page, "Accessibility settings");
    await scan(page);
    await page.getByLabel("High contrast").check();
    await page.getByRole("button", { name: "Done" }).click();
    await scan(page);
  });
});
