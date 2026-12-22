import { expect, test, type Page } from "@playwright/test";

const VIEWPORTS = [
  { width: 360, height: 800 },
  { width: 768, height: 1024 },
  { width: 1366, height: 900 },
];

const PAGES = [
  { path: "/", lang: "pt-BR", heading: "Eu Sou Lucas Paris", cv: "/lucas-paris.pdf" },
  { path: "/en", lang: "en", heading: "I am Lucas Paris", cv: "/lucas-paris-en.pdf" },
];

function collectConsoleErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));
  return errors;
}

// "instant": with the CSS smooth scroll, each scrollTo would interrupt the previous one.
async function scrollThrough(page: Page) {
  await page.evaluate(async () => {
    const step = window.innerHeight / 2;
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo({ top: y, behavior: "instant" });
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  });
}

const brokenImages = (page: Page) =>
  page.evaluate(() =>
    [...document.images]
      .filter((img) => img.checkVisibility() && !img.closest("[inert]"))
      .filter((img) => !img.complete || img.naturalWidth === 0)
      .map((img) => img.currentSrc || img.src),
  );

for (const viewport of VIEWPORTS) {
  for (const { path, lang, heading } of PAGES) {
    test(`${path} at ${viewport.width}px renders without overflow, errors or broken images`, async ({ page }) => {
      await page.setViewportSize(viewport);
      const errors = collectConsoleErrors(page);

      await page.goto(path);
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);

      await scrollThrough(page);
      await expect.poll(() => brokenImages(page), { timeout: 15_000 }).toEqual([]);

      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(0);
      expect(errors).toEqual([]);
    });
  }
}

for (const { path, cv } of PAGES) {
  test(`${path} links to its own CV`, async ({ page, request }) => {
    await page.goto(path);
    await expect(page.locator("a[download]")).toHaveAttribute("href", cv);

    const response = await request.get(cv);
    expect(response.ok()).toBe(true);
    expect(response.headers()["content-type"]).toBe("application/pdf");
  });
}

test("language selector switches pages and remembers the choice", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  const errors = collectConsoleErrors(page);
  const nav = page.locator("nav");

  await page.goto("/");
  await nav.locator("button[aria-expanded]").click();
  await nav.locator('a[hreflang="en"]').click();
  await expect(page).toHaveURL(/\/en$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");

  await page.goto("/");
  await expect(page).toHaveURL(/\/en$/);

  await nav.locator("button[aria-expanded]").click();
  await nav.locator('a[hreflang="pt-BR"]').click();
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await page.waitForTimeout(1_000);
  expect(new URL(page.url()).pathname).toBe("/");

  expect(errors).toEqual([]);
});
