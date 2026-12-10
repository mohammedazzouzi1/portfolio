import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
const slugs = [
  "nordvity",
  "whatsapp-orders",
  "smsi-platform",
  "shopmad",
  "multi-agent-orchestration-framework",
  "cinematic-storytelling-engine",
  "procedural-3d-visualization-engine",
  "ai-media-automation-pipeline",
  "cross-platform-publishing-engine",
  "intelligent-educational-media-engine",
  "autonomous-media-production-framework",
];
test("locale switching preserves project and sets document language", async ({
  page,
}) => {
  await page.goto("/projects/nordvity");
  await page.getByRole("link", { name: "Switch to English" }).click();
  await expect(page).toHaveURL(/\/en\/projects\/nordvity/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(
    page.getByRole("heading", { name: "The problem", exact: true }),
  ).toBeVisible();
});
test("theme persists and CV downloads a real PDF", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Changer de thème" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  const download = page.waitForEvent("download");
  await page.getByRole("link", { name: "Télécharger mon CV" }).click();
  expect((await download).suggestedFilename()).toBe("Mohammed-Azzouzi-CV.pdf");
  const response = await page.request.get("/cv/Mohammed-Azzouzi-CV.pdf");
  expect(response.status()).toBe(200);
  expect((await response.body()).subarray(0, 4).toString()).toBe("%PDF");
});
test("mobile menu supports keyboard closing and navigation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  const menu = page.getByRole("button", { name: "Menu de navigation" });
  await menu.click();
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  await page.getByRole("link", { name: "À propos", exact: true }).focus();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await menu.click();
  await page.getByRole("link", { name: "Projets", exact: true }).click();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await expect(page).toHaveURL(/#projects/);
});
for (const locale of ["", "/en"])
  for (const width of [320, 375, 768, 1280, 1920])
    test(`responsive routes ${locale || "fr"} at ${width}`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      for (const route of [
        locale || "/",
        ...slugs.map((s) => `${locale}/projects/${s}`),
      ]) {
        const response = await page.goto(route);
        expect(response?.status()).toBe(200);
        await expect(page.locator("h1")).toHaveCount(1);
        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= window.innerWidth,
          ),
        ).toBe(true);
      }
      expect(errors).toEqual([]);
    });
for (const theme of ["dark", "light"])
  test(`WCAG AA ${theme} homepage and project`, async ({ page }) => {
    await page.addInitScript(
      (value) => localStorage.setItem("theme", value),
      theme,
    );
    for (const route of ["/", "/en/projects/nordvity"]) {
      await page.goto(route);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(results.violations).toEqual([]);
    }
  });
test("SEO, sitemap and missing routes", async ({ page, request }) => {
  await page.goto("/");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    /^http:\/\/localhost:3000\/?$/,
  );
  expect(
    await page.locator('script[type="application/ld+json"]').textContent(),
  ).toContain("Person");
  expect((await request.get("/sitemap.xml")).status()).toBe(200);
  expect((await request.get("/robots.txt")).status()).toBe(200);
  expect((await request.get("/projects/missing-project")).status()).toBe(404);
});
