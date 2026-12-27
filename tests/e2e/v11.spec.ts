import { expect, test, type Page } from "@playwright/test";

async function care(page: Page, name: string) {
  await page.getByRole("button", { name: /^(Caregiver|Tagapag-alaga)$/ }).click();
  await page.locator(".care").getByRole("button", { name: new RegExp("^" + name) }).click();
}


const message = (page: Page) => page.getByTestId("message");

async function openApp(page: Page, prefs?: Record<string, unknown>) {
  if (prefs) await page.addInitScript((p) => localStorage.setItem("kinig:prefs:v1", JSON.stringify(p)), prefs);
  await page.goto("/app");
  await expect(page.locator(".quick-yes, .tile-yesno").first()).toBeVisible();
}

async function painLeftShoulder(page: Page) {
  await page.getByRole("tab", { name: "Body" }).click();
  await page.getByRole("checkbox", { name: "Left shoulder" }).click();
  await page.locator(".bodyview").getByRole("button", { name: "Pain", exact: true }).click();
  await page.getByRole("button", { name: "Show my message" }).click();
}

test.describe("Kinig Loop", () => {
  test("basic messages show at once, with no confirmation step", async ({ page }) => {
    await openApp(page);
    await page.locator(".quick-yes").click();
    await expect(message(page)).toHaveText("Yes.");
    await expect(page.locator(".loop")).toHaveCount(0);
  });

  test("caregiver checks; patient confirms; limits are stated", async ({ page }) => {
    await openApp(page);
    await painLeftShoulder(page);
    await page.getByRole("button", { name: "Check understanding" }).click();
    await expect(page.getByTestId("loop-state")).toHaveText("Checking understanding");
    await page.getByRole("button", { name: "I see your message" }).click();
    await expect(page.locator(".loop-states")).toContainText("Caregiver has seen it");
    await expect(page.getByTestId("loop-state")).toHaveText("Checking understanding");
    await page.locator(".loop .reply-yes").click();
    await expect(page.getByTestId("loop-state")).toHaveText("Understanding confirmed by the patient");
    await expect(page.locator(".loop")).toContainText("does not mean care was given, consent was given, or a clinical finding");
    await expect(message(page)).toHaveText("I feel pain in my left shoulder.");
  });

  test("clarification keeps the original and adds to it", async ({ page }) => {
    await openApp(page);
    await painLeftShoulder(page);
    await page.getByRole("button", { name: "Check understanding" }).click();
    await page.locator(".loop .reply-no").click();
    await expect(page.getByTestId("loop-state")).toHaveText("Clarification needed");
    await page.getByRole("tab", { name: "Communicate" }).click();
    await page.getByRole("button", { name: "Build" }).click();
    await page.getByRole("button", { name: "I feel", exact: true }).click();
    await page.getByRole("button", { name: "Dizzy" }).click();
    await page.getByRole("button", { name: "Use this sentence" }).click();
    await expect(message(page)).toHaveText("I feel pain in my left shoulder.");
    await expect(page.getByTestId("clarification")).toContainText("I feel dizzy.");
    await expect(page.getByTestId("loop-state")).toHaveText("Checking understanding");
    await expect(page.getByTestId("bridge")).toHaveText("Masakit ang kaliwang balikat ko. Nahihilo ako.");
    await page.locator(".loop .reply-yes").click();
    await expect(page.getByTestId("loop-state")).toHaveText("Understanding confirmed by the patient");
  });

  test("wait and silence never count as an answer", async ({ page }) => {
    await openApp(page);
    await page.locator(".quick-no").click();
    await page.getByRole("button", { name: "Check understanding" }).click();
    await page.waitForTimeout(3000);
    await expect(page.getByTestId("loop-state")).toHaveText("Checking understanding");
    await page.locator(".loop .reply-wait").click();
    await expect(page.getByTestId("loop-state")).toHaveText("Patient asked to wait");
    await page.waitForTimeout(3000);
    await expect(page.getByTestId("loop-state")).toHaveText("Patient asked to wait");
    await page.getByRole("button", { name: "I'm ready" }).click();
    await page.locator(".loop .reply-repeat").click();
    await expect(page.locator(".loop")).toContainText("asked you to say it again");
    await expect(page.getByTestId("loop-state")).toHaveText("Checking understanding");
  });

  test("regression: during a check the ordinary board cannot replace the patient's message", async ({ page }) => {
    await openApp(page);
    await page.getByRole("button", { name: "Thirst" }).click();
    await page.getByRole("button", { name: "I am thirsty." }).click();
    await page.getByRole("button", { name: "Check understanding" }).click();
    // Only one answer set: the board's Yes/No/Not sure/Wait are put aside while checking.
    await expect(page.locator(".quick-yes:visible")).toHaveCount(0);
    await expect(page.getByRole("tab", { name: "Body" })).toBeHidden();
    await expect(page.locator(".loop .reply-yes")).toBeVisible();
    await expect(page.locator(".loop-ask")).toBeFocused();
    await expect(message(page)).toHaveText("I am thirsty.");
    // Cancelling keeps the message and brings the board back, with focus on the main action.
    await page.getByRole("button", { name: "Cancel check" }).click();
    await expect(message(page)).toHaveText("I am thirsty.");
    await expect(page.locator(".loop")).toHaveCount(0);
    await expect(page.locator(".message-actions .btn-speak")).toBeFocused();
    await expect(page.locator(".quick-yes")).toBeVisible();
    // A new message chosen after the check is a fresh message.
    await page.locator(".quick-no").click();
    await expect(message(page)).toHaveText("No.");
  });

  test("regression: a Yes in the check confirms; it never replaces the message", async ({ page }) => {
    await openApp(page);
    await page.getByRole("button", { name: "Thirst" }).click();
    await page.getByRole("button", { name: "I am thirsty." }).click();
    await page.getByRole("button", { name: "Check understanding" }).click();
    await page.locator(".loop .reply-yes").click();
    await expect(message(page)).toHaveText("I am thirsty.");
    await expect(page.getByTestId("loop-state")).toHaveText("Understanding confirmed by the patient");
    await expect(page.locator(".loop")).toContainText("does not mean care was given, consent was given, or a clinical finding");
  });

  test("clarifying brings the board back with a clear banner", async ({ page }) => {
    await openApp(page);
    await page.locator(".quick-wait").click();
    await page.getByRole("button", { name: "Check understanding" }).click();
    await page.locator(".loop .reply-clarify").click();
    await expect(page.locator(".clarify-banner")).toContainText("the original stays");
    await page.locator(".quick-yes").click();
    await expect(message(page)).toHaveText("Please wait. I am not finished.");
    await expect(page.getByTestId("clarification")).toHaveText(/Yes\./);
  });
});

test.describe("bilingual bridge", () => {
  test("Filipino patient line, English caregiver line, same meaning", async ({ page }) => {
    await openApp(page, { lang: "fil" });
    await page.getByRole("tab", { name: "Katawan" }).click();
    await page.getByRole("checkbox", { name: "Kaliwang balikat" }).click();
    await page.locator(".bodyview").getByRole("button", { name: "Sakit", exact: true }).click();
    await page.getByRole("button", { name: "Ipakita ang mensahe ko" }).click();
    await expect(message(page)).toHaveText("Masakit ang kaliwang balikat ko.");
    await expect(page.getByTestId("bridge")).toHaveText("I feel pain in my left shoulder.");
  });

  test("typed text is never translated, and says so", async ({ page }) => {
    await openApp(page);
    await page.getByRole("button", { name: "Type", exact: true }).click();
    await page.getByLabel("Type your message").fill("Masakit tiyan ko");
    await page.getByRole("button", { name: "Use this text" }).click();
    await expect(page.locator(".bridge")).toContainText("No verified translation");
    await expect(page.getByTestId("bridge")).toHaveCount(0);
  });

  test("can be turned off", async ({ page }) => {
    await openApp(page, { bilingual: false });
    await page.locator(".quick-yes").click();
    await expect(page.locator(".bridge")).toHaveCount(0);
  });

  test("caregiver questions show both languages", async ({ page }) => {
    await openApp(page);
    await page.getByRole("tab", { name: "Conversation" }).click();
    await page.getByRole("button", { name: "Are you comfortable?" }).click();
    await expect(page.locator(".convo-stage .bridge")).toContainText("Komportable ka ba?");
  });
});

test.describe("adaptive modes", () => {
  test("patient can choose Yes/No and large display, and change back", async ({ page }) => {
    await openApp(page);
    await care(page, "Communication mode");
    await page.getByRole("button", { name: /^Yes \/ No/ }).click();
    await page.getByRole("button", { name: /^Large display/ }).click();
    await page.getByRole("button", { name: "Done" }).click();
    await expect(page.locator(".tile-yesno")).toHaveCount(4);
    await expect(page.locator("html")).toHaveAttribute("data-large", "on");
    const box = await page.locator(".tile-yesno").first().boundingBox();
    expect(box!.height).toBeGreaterThanOrEqual(150);
    await page.locator(".tile-yesno.quick-wait").click();
    await expect(message(page)).toHaveText("Please wait. I am not finished.");
    await care(page, "Communication mode");
    await page.getByRole("button", { name: /^Full board/ }).click();
    await page.getByRole("button", { name: "Done" }).click();
    await expect(page.locator(".tile")).toHaveCount(8);
  });

  test("scanning can be switched on from the mode panel, then selects on the board", async ({ page }) => {
    await openApp(page, { mode: "yesno", scanMs: 1000 });
    await care(page, "Communication mode");
    await page.getByRole("button", { name: /^Scanning/ }).click();
    await page.getByRole("button", { name: "Done" }).click();
    await expect(page.locator(".tile-yesno.quick-no.scan-on")).toBeVisible({ timeout: 15_000 });
    await page.keyboard.press("Enter");
    await expect(message(page)).toHaveText("No.");
  });
});

test.describe("communication passport", () => {
  test("session-only card that clear session removes", async ({ page }) => {
    await openApp(page);
    await care(page, "Communication passport");
    await page.getByRole("button", { name: "Nodding or shaking my head" }).click();
    await page.getByLabel("Give me extra time to answer").check();
    await page.getByLabel("Anything else, in my own words").fill("Prefer Tagalog");
    const card = page.locator(".passport").getByTestId("passport-card");
    await expect(card).toContainText("Nodding or shaking my head");
    await expect(card).toContainText("Give me extra time to answer");
    await expect(card).toContainText("Prefer Tagalog");
    await expect(card).toContainText("Pagtango o pag-iling");
    await page.getByRole("button", { name: "Show card" }).click();
    await expect(page.locator(".pcard-large")).toBeVisible();
    await page.getByRole("button", { name: "Close" }).click();
    await page.getByRole("button", { name: "Done" }).click();

    const stored = await page.evaluate(() => JSON.stringify(localStorage) + JSON.stringify(sessionStorage));
    expect(stored).not.toContain("Prefer Tagalog");
    expect(stored).not.toContain("nod");

    await care(page, "Clear session");
    await care(page, "Communication passport");
    await expect(page.getByLabel("Anything else, in my own words")).toHaveValue("");
    await expect(page.locator(".passport").getByTestId("passport-card")).not.toContainText("Nodding");
  });
});

test.describe("left and right stay the patient's own everywhere", () => {
  test("back view, list, sentence and caregiver summary agree", async ({ page }) => {
    await openApp(page);
    await page.getByRole("tab", { name: "Body" }).click();
    await page.getByRole("button", { name: "Back", exact: true }).click();
    const fig = (await page.getByTestId("figure").boundingBox())!;
    const shoulder = (await page.locator('[data-region="left-shoulder"]').boundingBox())!;
    expect(shoulder.x + shoulder.width / 2).toBeLessThan(fig.x + fig.width / 2);
    await page.locator('[data-region="left-shoulder"]').click();
    await page.getByRole("button", { name: "Front", exact: true }).click();
    await expect(page.getByRole("checkbox", { name: "Left shoulder" })).toHaveAttribute("aria-checked", "true");
    await page.getByRole("button", { name: "List" }).click();
    await expect(page.locator(".region-list").getByRole("button", { name: "Left shoulder" })).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator(".region-list").getByRole("button", { name: "Right shoulder" })).toHaveAttribute("aria-pressed", "false");
    await page.locator(".bodyview").getByRole("button", { name: "Numbness" }).click();
    await expect(page.getByTestId("body-summary")).toHaveText("The patient indicated numbness in the left shoulder.");
    await page.getByRole("button", { name: "Show my message" }).click();
    await expect(message(page)).toHaveText("I feel numbness in my left shoulder.");
    await expect(page.getByTestId("bridge")).toHaveText("Manhid ang kaliwang balikat ko.");
  });
});
