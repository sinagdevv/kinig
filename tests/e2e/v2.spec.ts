import { expect, test, type Page } from "@playwright/test";

async function skipIntro(page: Page) {
  const skip = page.getByTestId("intro-skip");
  if (await skip.isVisible()) await skip.click();
}


const message = (page: Page) => page.getByTestId("message");
const desktopOnly = () => test.skip(test.info().project.name !== "desktop", "runs once");

async function openApp(page: Page, prefs?: Record<string, unknown>) {
  if (prefs) await page.addInitScript((p) => localStorage.setItem("kinig:prefs:v1", JSON.stringify(p)), prefs);
  await page.goto("/app");
  await expect(page.locator(".quick-yes, .tile-yesno, .tile-simple").first()).toBeVisible();
}

test.describe("opening animation", () => {
  test("plays automatically on the landing page and never blocks it", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-intro", "play");
    await expect(page.getByTestId("intro")).toBeVisible();
    // Content is in the DOM and accessible while the animation runs.
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Care begins with listening.");
    await expect(page.locator("html")).not.toHaveAttribute("data-intro", "play", { timeout: 6000 });
    await expect(page.getByTestId("intro")).toBeHidden();
  });

  test("skip button and Escape end it at once", async ({ page }) => {
    await page.goto("/");
    await page.getByTestId("intro-skip").click();
    await expect(page.getByTestId("intro")).toBeHidden();
    await page.evaluate(() => sessionStorage.clear());
    await page.goto("/");
    await expect(page.getByTestId("intro")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByTestId("intro")).toBeHidden();
  });

  test("does not replay in the same session", async ({ page }) => {
    await page.goto("/");
    await page.getByTestId("intro-skip").click();
    await page.goto("/research");
    await page.goto("/");
    await expect(page.locator("html")).not.toHaveAttribute("data-intro", "play");
  });

  test("never plays with reduced motion", async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: "reduce" });
    const page = await ctx.newPage();
    await page.goto("/");
    await expect(page.locator("html")).not.toHaveAttribute("data-intro", "play");
    await expect(page.getByTestId("intro")).toBeHidden();
    await ctx.close();
  });

  test("direct links to /app and /print never play it", async ({ page }) => {
    for (const path of ["/app", "/print"]) {
      await page.goto(path);
      await expect(page.locator("html")).not.toHaveAttribute("data-intro", "play");
      await expect(page.getByTestId("intro")).toHaveCount(0);
    }
  });
});

test.describe("landing demonstrations are isolated", () => {
  test("nothing done in a demo reaches the real app", async ({ page }) => {
    await page.goto("/");
    await skipIntro(page);
    const hero = page.locator(".lp-hero-demo");
    await expect(hero.getByTestId("message")).toHaveText("Masakit ang kaliwang balikat ko.");
    await expect(hero.getByTestId("bridge")).toHaveText("I feel pain in my left shoulder.");
    await hero.locator(".quick-no").click();
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    expect(await page.evaluate(() => localStorage.getItem("kinig:prefs:v1"))).toBeNull();
    await page.goto("/app");
    await expect(message(page)).toHaveText("Choose a message below.");
    await expect(page.getByRole("tab", { name: "Body" })).toBeVisible();
  });

  test("Loop walkthrough waits for each tap and shows the correction", async ({ page }) => {
    await page.goto("/");
    await skipIntro(page);
    const demo = page.locator(".loop-demo");
    await demo.getByRole("button", { name: "Patient: show my message" }).click();
    await demo.getByRole("button", { name: /right shoulder/ }).click();
    await page.waitForTimeout(1500);
    await expect(demo.locator(".loop-demo-status")).toHaveText("Checking understanding");
    await demo.getByRole("button", { name: "Patient: No" }).click();
    await demo.getByRole("button", { name: /Left, not right/ }).click();
    await demo.getByRole("button", { name: /left shoulder/ }).click();
    await demo.getByRole("button", { name: "Patient: Yes" }).click();
    await expect(demo.locator(".loop-demo-status")).toHaveText("Understanding confirmed by the patient");
    await expect(demo).toContainText("Masakit ang kaliwang balikat ko.");
  });
});

test.describe("body map", () => {
  test("every paired region maps to the patient's own side, front and back", async ({ page }) => {
    await openApp(page);
    await page.getByRole("tab", { name: "Body" }).click();
    for (const view of ["Front", "Back"] as const) {
      await page.getByRole("button", { name: view, exact: true }).click();
      const fig = (await page.getByTestId("figure").boundingBox())!;
      const mid = fig.x + fig.width / 2;
      const ids = await page.locator("[data-region]").evaluateAll((els) => els.map((e) => e.getAttribute("data-region")!));
      expect(ids.length).toBeGreaterThan(20);
      for (const id of ids) {
        if (!/^(left|right)-/.test(id)) continue;
        const b = (await page.locator(`[data-region="${id}"]`).boundingBox())!;
        const cx = b.x + b.width / 2;
        const onViewerRight = cx > mid;
        // Front: patient's left is on the viewer's right. Back: on the viewer's left.
        const expected = view === "Front" ? id.startsWith("left-") : id.startsWith("right-");
        expect(onViewerRight, `${view} ${id}`).toBe(expected);
      }
    }
  });

  test("three taps: place, feeling, show; location alone also works", async ({ page }) => {
    await openApp(page);
    await page.getByRole("tab", { name: "Body" }).click();
    await page.getByRole("checkbox", { name: "Left shoulder" }).click();
    await expect(page.getByTestId("body-preview")).toHaveText("This area: left shoulder.");
    await page.locator(".bodyview").getByRole("button", { name: "Pain", exact: true }).click();
    await expect(page.getByTestId("body-preview")).toHaveText("I feel pain in my left shoulder.");
    await expect(page.getByTestId("body-state")).toHaveText(/Draft, not shown yet/i);
    await page.getByRole("button", { name: "Show my message" }).click();
    await expect(message(page)).toHaveText("I feel pain in my left shoulder.");
    // Regression: the panel must not keep saying "Draft" once the message is on screen.
    await expect(page.getByTestId("body-state")).toHaveText(/Shown above/i);
    await expect(page.getByTestId("bridge")).toHaveText("Masakit ang kaliwang balikat ko.");

    await page.locator(".bodyview").getByRole("button", { name: "Pain", exact: true }).click();
    await page.locator(".bodyview").getByRole("button", { name: "Not sure" }).click();
    await expect(page.getByTestId("body-preview")).toHaveText("I feel something in my left shoulder, but I am not sure what.");
  });

  test("no number is required; a number is optional and patient-reported", async ({ page }) => {
    await openApp(page);
    await page.getByRole("tab", { name: "Body" }).click();
    await expect(page.locator(".scale-n")).toHaveCount(0);
    await page.getByRole("checkbox", { name: "Right knee" }).click();
    await page.getByRole("button", { name: /Add a number/ }).click();
    await page.getByRole("button", { name: "6", exact: true }).click();
    await expect(page.getByTestId("body-summary")).toHaveText("The patient selected: right knee. No sensation selected. Patient-reported intensity: 6 out of 10.");
  });

  test("small regions: zoom enlarges them; chips remove and undo", async ({ page }) => {
    await openApp(page);
    await page.getByRole("tab", { name: "Body" }).click();
    const elbow = page.locator('[data-region="left-elbow"]');
    const before = (await elbow.boundingBox())!.height;
    await page.getByRole("button", { name: "Upper", exact: true }).click();
    const after = (await elbow.boundingBox())!.height;
    // Width-limited phones gain less than tall desktop screens; the list view is the main phone fallback.
    expect(after).toBeGreaterThan(before * 1.15);
    await elbow.click();
    await page.getByRole("checkbox", { name: "Left hand" }).click();
    await expect(page.locator(".selected-regions")).toContainText("Left elbow");
    await page.locator(".selected-regions").getByRole("button", { name: "Undo" }).click();
    await expect(page.locator(".selected-regions")).not.toContainText("Left hand");
    await page.getByRole("button", { name: "Remove: Left elbow" }).click();
    await expect(page.locator(".selected-regions")).toHaveCount(0);
  });
});

test.describe("boards", () => {
  test("simple board is a balanced grid that includes Wait", async ({ page }) => {
    await openApp(page, { mode: "simple" });
    const tiles = page.locator(".tile-simple");
    await expect(tiles).toHaveCount(6);
    await expect(page.locator(".tile-simple.quick-wait")).toBeVisible();
    const tops = await tiles.evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().top)));
    const rows = new Map<number, number>();
    for (const t of tops) rows.set(t, (rows.get(t) ?? 0) + 1);
    const counts = [...rows.values()];
    // 3×2 or 2×3: every row full, no orphan.
    expect(new Set(counts).size).toBe(1);
    expect([2, 3]).toContain(counts[0]);
    for (const b of await tiles.all()) expect((await b.boundingBox())!.height).toBeGreaterThanOrEqual(88);
  });

  test("Yes/No mode: Yes, No, Not sure and Wait", async ({ page }) => {
    await openApp(page, { mode: "yesno" });
    await expect(page.locator(".tile-yesno")).toHaveText([/Yes/, /No/, /Not sure/, /Wait/]);
  });

  test("message actions only appear when there is a message; Speak leads", async ({ page }) => {
    await openApp(page);
    await expect(page.locator(".message-actions button")).toHaveCount(0);
    await page.locator(".quick-yes").click();
    await expect(page.locator(".btn-speak")).toContainText("Speak");
    const speak = (await page.locator(".btn-speak").boundingBox())!;
    const show = (await page.getByRole("button", { name: "Show large" }).boundingBox())!;
    expect(speak.height).toBeGreaterThan(show.height);
  });

  test("the displayed message survives tab changes and an unfinished draft", async ({ page }) => {
    await openApp(page);
    await page.locator(".quick-yes").click();
    await page.getByRole("tab", { name: "Body" }).click();
    await page.getByRole("checkbox", { name: "Chest" }).click();
    await page.getByRole("tab", { name: "Conversation" }).click();
    await page.getByRole("tab", { name: "Communicate" }).click();
    await expect(message(page)).toHaveText("Yes.");
    await page.getByRole("tab", { name: "Body" }).click();
    await expect(page.locator(".bodyview .draft-label")).toBeVisible();
    await expect(page.getByRole("checkbox", { name: "Chest" })).toHaveAttribute("aria-checked", "true");
  });
});

test.describe("conversation and Loop", () => {
  test("patient can correct an answer before confirming", async ({ page }) => {
    await openApp(page);
    await page.getByRole("tab", { name: "Conversation" }).click();
    await page.getByRole("button", { name: "Did you understand?" }).click();
    await page.locator(".reply-no").click();
    await expect(page.getByTestId("answer")).toHaveText("No");
    await page.getByRole("button", { name: "No, choose again" }).click();
    await page.locator(".reply-yes").click();
    await page.getByRole("button", { name: "Yes, that's right" }).click();
    await expect(page.locator(".convo-log")).toContainText("Did you understand?");
    await expect(page.locator(".convo-log li")).toHaveCount(1);
  });

  test("caregiver's understanding is shown separately and never replaces the message", async ({ page }) => {
    await openApp(page);
    await page.locator(".quick-yes").click();
    await page.getByRole("button", { name: "Check understanding" }).click();
    await page.getByLabel("Caregiver understood (optional)").fill("You want water");
    await expect(page.locator(".loop-ask")).toContainText("“You want water”");
    await page.locator(".loop .reply-no").click();
    await expect(message(page)).toHaveText("Yes.");
    await expect(page.getByTestId("loop-state")).toHaveText("Clarification needed");
  });
});

test.describe("passport", () => {
  test("printing asks first and reminds about patient information", async ({ page }) => {
    await openApp(page);
    await page.getByRole("button", { name: "Caregiver" }).click();
    await page.locator(".care").getByRole("button", { name: /^Communication passport/ }).click();
    await page.getByRole("button", { name: "Print card" }).click();
    await expect(page.locator(".print-ask")).toContainText("dispose of them securely");
    await page.getByRole("button", { name: "Cancel" }).click();
    await expect(page.locator(".print-ask")).toHaveCount(0);
  });
});

test.describe("speech privacy", () => {
  test("an online-only voice is not used unless allowed", async ({ page }) => {
    await page.addInitScript(() => {
      const spoken: string[] = [];
      (window as unknown as { __spoken: string[] }).__spoken = spoken;
      class U { text: string; voice: unknown = null; lang = ""; rate = 1; onstart?: () => void; onend?: () => void; onerror?: () => void; constructor(t: string) { this.text = t; } }
      Object.defineProperty(window, "SpeechSynthesisUtterance", { value: U });
      Object.defineProperty(window, "speechSynthesis", {
        value: {
          getVoices: () => [{ lang: "en-US", name: "Cloud", localService: false }],
          speak: (u: U) => { spoken.push(u.text); setTimeout(() => u.onend?.(), 10); },
          cancel: () => {}, addEventListener: () => {},
        },
      });
    });
    await openApp(page);
    await page.locator(".quick-yes").click();
    await page.locator(".btn-speak").click();
    await expect(page.getByTestId("voice-note")).toContainText("Only an online voice is available");
    await expect(page.locator(".btn-speak")).toContainText("Show large");
    expect(await page.evaluate(() => (window as unknown as { __spoken: string[] }).__spoken)).toEqual([]);
  });
});

test.describe("research page", () => {
  test("reachable from the landing page, with working citations", async ({ page }) => {
    await page.goto("/");
    await skipIntro(page);
    await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Research" }).click();
    await expect(page).toHaveURL(/\/research$/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("still unproven");
    await expect(page.locator("#ref-1")).toContainText("Rose");
    await expect(page.locator("#matrix .rs-row")).toHaveCount(18);
    await page.locator(".rs-safeguards .cite").first().click();
    await expect(page).toHaveURL(/#ref-1$/);
  });
});

test.describe("print", () => {
  test("print layout hides controls and fits the page", async ({ page }) => {
    desktopOnly();
    await page.goto("/print");
    await page.emulateMedia({ media: "print" });
    await expect(page.locator(".pb-tools")).toBeHidden();
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(over).toBeLessThanOrEqual(0);
  });
});

test.describe("v2.2 patient/caregiver separation", () => {
  test("caregiver panel: aligned rows, quick settings that work, and focus returns", async ({ page }) => {
    await openApp(page);
    const opener = page.getByRole("button", { name: "Caregiver" });
    await opener.click();
    const rows = page.locator(".care-row");
    await expect(rows).toHaveCount(4);
    const xs = await rows.evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().left)));
    expect(new Set(xs).size).toBe(1);
    await page.getByLabel("High contrast").check();
    await expect(page.locator("html")).toHaveAttribute("data-contrast", "high");
    await page.getByRole("button", { name: /Text size: Largest/ }).click();
    await page.keyboard.press("Escape");
    await expect(opener).toBeFocused();
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(over).toBeLessThanOrEqual(0);
  });

  test("Yes/No mode is only four answers: no tabs", async ({ page }) => {
    await openApp(page, { mode: "yesno" });
    await expect(page.locator(".tile-yesno")).toHaveCount(4);
    await expect(page.locator(".tabs")).toBeHidden();
  });

  test("body map fits a landscape tablet without scrolling", async ({ page }) => {
    test.skip(test.info().project.name !== "desktop", "sets its own viewport");
    await page.setViewportSize({ width: 1180, height: 820 });
    await openApp(page);
    await page.getByRole("tab", { name: "Body" }).click();
    const fig = (await page.getByTestId("figure").boundingBox())!;
    expect(fig.y + fig.height).toBeLessThanOrEqual(820);
  });
});
