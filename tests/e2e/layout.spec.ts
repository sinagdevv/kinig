import { expect, test, type Page } from "@playwright/test";

async function skipIntro(page: Page) {
  const skip = page.getByTestId("intro-skip");
  if (await skip.isVisible()) await skip.click();
}


async function care(page: Page, name: string) {
  await page.getByRole("button", { name: /^(Caregiver|Tagapag-alaga)$/ }).click();
  await page.locator(".care").getByRole("button", { name: new RegExp("^" + name) }).click();
}


// Runs once (desktop project) and sets each width itself.
const WIDTHS = [320, 360, 390, 768, 1024, 1440, 1920];

test.describe("no horizontal overflow", () => {
  test.beforeEach(() => test.skip(test.info().project.name !== "desktop", "widths are set explicitly"));

  for (const width of WIDTHS) {
    test(`${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      const check = async (label: string) => {
        const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(over, `${label} overflows by ${over}px`).toBeLessThanOrEqual(0);
      };
      await page.goto("/");
      await skipIntro(page);
      await check("landing");
      await page.goto("/research");
      await check("research");
      await page.goto("/print");
      await check("print");
      await page.addInitScript(() => localStorage.setItem("kinig:prefs:v1", JSON.stringify({ textScale: 1.5 })));
      await page.goto("/app");
      await check("app at largest text");
      await page.getByRole("button", { name: "Build" }).click();
      await page.getByRole("button", { name: "I feel" }).click();
      await page.getByRole("button", { name: "Pain", exact: true }).click();
      await check("builder");
      await page.getByRole("button", { name: "Type", exact: true }).click();
      await check("typing");
      await page.getByRole("tab", { name: "Body" }).click();
      await check("body");
      await page.getByRole("tab", { name: "Conversation" }).click();
      await page.getByRole("button", { name: "Would you like me to explain again?" }).click();
      await check("conversation");
      await page.getByRole("tab", { name: "Communicate" }).click();
      await page.locator(".quick-yes").click();
      await page.getByRole("button", { name: "Check understanding" }).click();
      await check("loop");
      await care(page, "Accessibility settings");
      await check("settings");
      await page.getByRole("button", { name: "Done" }).click();
      await care(page, "Communication mode");
      await check("modes");
      await page.getByRole("button", { name: "Done" }).click();
      await care(page, "Communication passport");
      await check("passport");
    });
  }

  test("Filipino at largest text with high contrast on a phone", async ({ page }) => {
    await page.setViewportSize({ width: 412, height: 915 });
    await page.addInitScript(() => localStorage.setItem("kinig:prefs:v1", JSON.stringify({ textScale: 1.5, contrast: true, lang: "fil" })));
    await page.goto("/app");
    await page.locator(".quick-yes").click();
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(over, `overflows by ${over}px`).toBeLessThanOrEqual(0);
  });

  for (const [w, h, label] of [[1024, 768, "tablet landscape"], [1194, 834, "large tablet landscape"], [768, 1024, "tablet portrait"]] as const) {
    test(`${label} ${w}x${h}`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: h });
      await page.addInitScript(() => localStorage.setItem("kinig:prefs:v1", JSON.stringify({ large: true, lang: "fil" })));
      await page.goto("/app");
      await page.locator(".quick-yes").click();
      await page.getByRole("button", { name: "Tiyakin ang pagkaunawa" }).click();
      const open = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(open, "open check overflows").toBeLessThanOrEqual(0);
      // The board is set aside during a check; cancelling brings the tabs back.
      await page.getByRole("button", { name: "Kanselahin ang pagtitiyak" }).click();
      for (const tab of ["Makipag-usap", "Katawan", "Usapan"]) {
        await page.getByRole("tab", { name: tab }).click();
        const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(over, `${tab} overflows`).toBeLessThanOrEqual(0);
      }
      // The patient's message must be readable without scrolling.
      const box = (await page.getByTestId("message").boundingBox())!;
      expect(box.y).toBeLessThan(h / 2);
    });
  }
});

test.describe("touch targets", () => {
  test("main board choices are at least 64px", async ({ page }) => {
    await page.goto("/app");
    for (const sel of [".tile", ".quick-btn", ".tabs > button"]) {
      for (const b of await page.locator(sel).all()) {
        const box = await b.boundingBox();
        expect(Math.min(box!.width, box!.height), sel).toBeGreaterThanOrEqual(64);
      }
    }
    await page.getByRole("button", { name: "Pain or discomfort" }).click();
    for (const b of await page.locator(".phrase").all()) {
      expect((await b.boundingBox())!.height).toBeGreaterThanOrEqual(64);
    }
  });
});
