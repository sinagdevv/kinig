import { expect, test } from "@playwright/test";

// Requires the production server (service worker is disabled in development).
test("board works offline after the first visit", async ({ page, context }) => {
  test.skip(test.info().project.name !== "desktop", "one run is enough");
  await page.goto("/app");
  await page.evaluate(async () => {
    const reg = await navigator.serviceWorker.ready;
    if (!navigator.serviceWorker.controller) {
      await new Promise((r) => navigator.serviceWorker.addEventListener("controllerchange", r, { once: true }));
    }
    return reg.active?.state;
  });
  const names = await page.evaluate(async () => (await window.caches.keys()).filter((k) => k.startsWith("kinig-")));
  expect(names).toHaveLength(1);

  await context.setOffline(true);
  await page.reload();
  await expect(page.locator(".offline")).toBeVisible();
  await page.getByRole("button", { name: "Pain or discomfort" }).click();
  await page.getByRole("button", { name: "I am in pain." }).click();
  await expect(page.getByTestId("message")).toHaveText("I am in pain.");
  await page.getByRole("tab", { name: "Body" }).click();
  await page.getByRole("checkbox", { name: "Right knee" }).click();
  await expect(page.getByTestId("body-summary")).toContainText("right knee");

  await page.goto("/print");
  await expect(page.getByText("Point to what you want to say.")).toBeVisible();

  // The cache holds the app shell only, never what the patient said.
  const cached = await page.evaluate(async () => {
    const out: string[] = [];
    for (const key of await caches.keys()) {
      const c = await caches.open(key);
      for (const req of await c.keys()) out.push(req.url);
    }
    return out;
  });
  expect(cached.join(" ")).not.toMatch(/pain|knee/i);
  await context.setOffline(false);
});
