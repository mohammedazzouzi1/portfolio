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
for (const locale of ["", "/en"])
  for (const [width, height] of [
    [320, 568],
    [360, 800],
    [390, 844],
    [430, 932],
    [768, 1024],
    [1024, 768],
    [1280, 800],
    [1440, 900],
    [1920, 1080],
  ]) {
    test(`redesign ${locale || "fr"} ${width}x${height}`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => {
        if (m.type() === "error") errors.push(m.text());
      });
      for (const route of [
        locale || "/",
        ...slugs.map((slug) => `${locale}/projects/${slug}`),
      ]) {
        const response = await page.goto(route);
        expect(response?.status()).toBe(200);
        await page.evaluate(() => document.fonts.ready);
        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
          route,
        ).toBe(true);
        await expect(page.locator("h1")).toHaveCount(1);
        await expect(page.locator("html")).toHaveAttribute(
          "lang",
          locale ? "en" : "fr",
        );
        for (const link of await page.locator('main a[href^="#"]').all()) {
          const id = (await link.getAttribute("href"))!.slice(1);
          expect(await page.locator(`[id="${id}"]`).count()).toBe(1);
        }
      }
      expect(errors).toEqual([]);
    });
  }
test("system map and both pipelines work with the keyboard", async ({
  page,
}) => {
  await page.goto("/en");
  const security = page.getByRole("button", { name: /02 SECURITY/ });
  await security.focus();
  await page.keyboard.press("Enter");
  await expect(security).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#domain-description")).toContainText(
    "RBAC / 2FA / Audit",
  );
  const caption = page.getByRole("button", { name: /04 Caption/ });
  await caption.focus();
  await page.keyboard.press("Space");
  await expect(caption).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#pipeline-video")).toContainText(
    "Ollama generates",
  );
  const confirm = page.getByRole("button", { name: /04 Confirm/ });
  await confirm.click();
  await expect(confirm).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#pipeline-orders")).toContainText(
    "Confirmation consumes reserved stock",
  );
});
test("mobile sheet traps focus, scrolls and closes without losing navigation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/en");
  await page
    .getByRole("button", { name: "Navigation menu", exact: true })
    .click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  for (let i = 0; i < 14; i++) {
    await page.keyboard.press("Tab");
    expect(
      await page.evaluate(() => !!document.activeElement?.closest("dialog")),
    ).toBe(true);
  }
  const axe = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  expect(
    axe.violations.map((v) => ({
      id: v.id,
      targets: v.nodes.map((n) => n.target),
    })),
  ).toEqual([]);
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(
    page.getByRole("button", { name: "Navigation menu", exact: true }),
  ).toBeFocused();
  expect(await page.evaluate(() => document.body.style.overflow)).toBe("");
});
test("active navigation follows sections and reduced motion stops traces", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.locator("#projects").scrollIntoViewIfNeeded();
  await expect(
    page.locator('.desktop-navigation a[href="/#projects"]'),
  ).toHaveAttribute("aria-current", "location");
  expect(
    await page
      .locator(".map-line-active")
      .evaluate((el) => getComputedStyle(el).animationName),
  ).toBe("none");
  await page.locator("#experience").scrollIntoViewIfNeeded();
  await expect(
    page.locator('.desktop-navigation a[href="/#experience"]'),
  ).toHaveAttribute("aria-current", "location");
});
for (const theme of ["dark", "light"])
  test(`all case studies accessible in ${theme}`, async ({ page }) => {
    await page.addInitScript(
      (value) => localStorage.setItem("theme", value),
      theme,
    );
    for (const slug of slugs) {
      await page.goto(`/projects/${slug}`);
      await expect(page.locator(".case-chapter")).toHaveCount(9);
      const r = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(
        r.violations.map((v) => ({
          id: v.id,
          targets: v.nodes.map((n) => n.target),
        })),
      ).toEqual([]);
    }
  });
