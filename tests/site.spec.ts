import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const pages = [
  "/",
  "/about",
  "/projects",
  "/projects/methaq-motor-claims",
  "/projects/rag-system",
  "/projects/mini-social",
  "/projects/postpal-admin",
  "/projects/insurance-chatbot",
  "/experience",
  "/skills",
  "/blog",
  "/blog/rag-chatbot-that-knows-when-not-to-answer",
  "/blog/dialogflow-intents-vs-llm-fallback",
  "/blog/multi-step-insurance-claim-forms-react",
  "/contact",
  "/resume",
];

test.describe("routes", () => {
  for (const path of pages) {
    test(`${path} renders with one h1 and no serious axe issues`, async ({ page }) => {
      const res = await page.goto(path);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      await page.emulateMedia({ reducedMotion: "reduce" });
      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
      const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
      expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
    });
  }
});

test("no horizontal overflow at common widths, in both themes", async ({ page }) => {
  test.setTimeout(120_000);
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const theme of ["dark", "light"]) {
    await page.addInitScript((t) => localStorage.setItem("theme", t), theme);
    for (const width of [375, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      for (const path of ["/", "/projects/methaq-motor-claims", "/blog/rag-chatbot-that-knows-when-not-to-answer", "/contact"]) {
        await page.goto(path, { waitUntil: "load" });
        await page.waitForTimeout(300);
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        expect(overflow, `${theme} ${width}px ${path}`).toBeLessThanOrEqual(0);
      }
    }
  }
});

test("theme toggle persists across reloads", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.getByTestId("theme-toggle").click();
  await expect(page.locator("html")).toHaveClass(/light/);
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/light/);
});

test("command palette opens with Ctrl+K and navigates", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.keyboard.press("Control+k");
  const input = page.getByPlaceholder("Search pages, projects, posts...");
  await expect(input).toBeVisible();
  await input.fill("RAG System");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/projects\/rag-system$/);
});

test("mobile menu opens and closes with Escape", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/");
  await page.getByTestId("mobile-menu-button").click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("contact form validates on the client", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText("Please enter your name.")).toBeVisible();
  await expect(page.locator("#contact-name")).toHaveAttribute("aria-invalid", "true");
});

test("contact form falls back to email when mail is not configured", async ({ page }) => {
  await page.goto("/contact");
  await page.waitForTimeout(3200);
  await page.fill("#contact-name", "Test Recruiter");
  await page.fill("#contact-email", "recruiter@company.test");
  await page.fill("#contact-message", "Hello Sahil, I would like to talk about a full stack role.");
  await page.getByRole("button", { name: "Send message" }).click();
  const outcome = page.getByTestId("contact-error").or(page.getByTestId("contact-success"));
  await expect(outcome).toBeVisible();
});

test("contact API drops honeypot submissions silently", async ({ request }) => {
  const res = await request.post("/api/contact", {
    data: {
      name: "Bot",
      email: "bot@spam.test",
      message: "Buy cheap things now, best prices on the internet.",
      website: "http://spam.test",
      startedAt: Date.now() - 10_000,
    },
  });
  expect(res.status()).toBe(200);
  expect(await res.json()).toEqual({ ok: true });
});

test("resume PDF, sitemap, robots and feed are served", async ({ request }) => {
  const pdf = await request.get("/resume/Sahil-Hirpara-Resume.pdf");
  expect(pdf.status()).toBe(200);
  expect(pdf.headers()["content-type"]).toContain("pdf");

  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("/projects/methaq-motor-claims");
  expect(sitemap).toContain("/blog/rag-chatbot-that-knows-when-not-to-answer");

  expect(await (await request.get("/robots.txt")).text()).toContain("Sitemap:");
  expect(await (await request.get("/feed.xml")).text()).toContain("<rss");
});

test("unknown routes show the custom 404", async ({ page }) => {
  const res = await page.goto("/this-page-does-not-exist");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("not confident");
});

test("mermaid diagrams render as SVG", async ({ page }) => {
  await page.goto("/projects/methaq-motor-claims");
  const figures = page.locator("[data-mermaid]");
  await expect(figures.first()).toHaveAttribute("data-mermaid", "ready", { timeout: 15_000 });
  const count = await figures.count();
  for (let i = 0; i < count; i++) {
    await expect(figures.nth(i)).toHaveAttribute("data-mermaid", "ready", { timeout: 15_000 });
    await expect(figures.nth(i).locator("svg")).toHaveCount(1);
  }
});
