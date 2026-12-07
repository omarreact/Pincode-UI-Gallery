import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";

const picks = JSON.parse(readFileSync(new URL("../src/data/picks.json", import.meta.url), "utf8"));
const slugs = ["obsidian", "atelier", "gridlock", "northstar", "pulseworks", "tradenova", "fyntic", "fexiva", "ideck", "kickgent", "flowvy"];

// Fails on page errors and on any broken request to OUR origin. Requests to
// third-party hosts (e.g. web fonts used by some designs) are ignored here.
const collectErrors = (page) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("response", (r) => {
    if (r.url().startsWith("http://localhost:3100") && r.status() >= 400 && !/favicon/.test(r.url())) errors.push(`${r.status()} ${r.url()}`);
  });
  page.on("console", (m) => {
    if (m.type() === "error" && !/favicon|Failed to load resource/.test(m.text())) errors.push(m.text());
  });
  return errors;
};

test("home renders the gallery, not a redirect", async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto("/");
  await expect(page).toHaveURL(/localhost:\d+\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator("#result-count")).toHaveText("111 of 111 designs");
  await expect(page.locator("article")).toHaveCount(111);
  expect(errors).toEqual([]);
});

test("filter tabs show the right counts and cards", async ({ page }) => {
  await page.goto("/");
  const counts = { all: 111, original: 5, reference: 6, themeforest: 100 };
  for (const [key, n] of Object.entries(counts)) {
    const tab = page.locator(`[data-filter=${key}]`);
    await expect(tab).toContainText(String(n));
    await tab.click();
    await expect(page.locator("article")).toHaveCount(n);
  }
});

test("search finds cards and shows an empty state", async ({ page }) => {
  await page.goto("/");
  await page.fill("#design-search", "bitrader");
  await expect(page.locator("article")).toHaveCount(1);
  await expect(page.locator("article h3")).toHaveText("Bitrader");
  await page.fill("#design-search", "tailwind");
  await expect(page.locator("article h3")).toHaveText(["Fxtrade", "Monst"]);
  await page.fill("#design-search", "zzzzzz");
  await expect(page.getByTestId("empty-state")).toBeVisible();
  await page.getByRole("button", { name: "Reset search" }).click();
  await expect(page.locator("article")).toHaveCount(111);
});

test("every ThemeForest card links out safely and demo links match the data", async ({ page }) => {
  await page.goto("/");
  await page.locator("[data-filter=themeforest]").click();
  const cards = page.getByTestId("pick-card");
  await expect(cards).toHaveCount(100);
  const links = await cards.locator("a").evaluateAll((as) =>
    as.map((a) => ({ href: a.href, target: a.target, rel: a.rel, text: a.textContent.trim() })),
  );
  // Each card: Dossier (internal) + Live/Author demo + ThemeForest
  expect(links).toHaveLength(300);
  const external = links.filter((l) => l.target === "_blank");
  expect(external).toHaveLength(200);
  for (const l of external) {
    expect(l.rel).toContain("noopener");
  }
  const hrefs = new Set(links.map((l) => l.href));
  for (const p of picks) {
    expect(hrefs.has(p.url)).toBe(true);
    if (p.author_demo) expect(hrefs.has(p.author_demo)).toBe(true);
    else expect(hrefs.has(p.demo)).toBe(true);
  }
});

test("discovery routes render for enriched picks and matched pages", async ({ page }) => {
  await page.goto("/picks/saasland-wordpress/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Saasland");
  await expect(page.getByTestId("discovery-status")).toHaveText("Official source verified");
  await expect(page.getByText("Verified Official Source").first()).toBeVisible();
  await page.goto("/pages/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Individual pages");
  await expect(page.getByTestId("demo-page-card").first()).toBeVisible();
  await page.goto("/pages/saasland-crm-software/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("CRM Software");
});

test("enriched cards never show Awaiting source when official source is verified", async ({ page }) => {
  await page.goto("/");
  await page.locator("[data-filter=themeforest]").click();
  const saasland = page.locator('[data-testid=pick-card]').filter({ hasText: "Saasland" });
  await expect(saasland.getByTestId("discovery-status")).toHaveText("Official source verified");
  await expect(saasland.getByTestId("discovery-status")).not.toHaveText("Awaiting source");
});

test("discovery status filter narrows ThemeForest cards", async ({ page }) => {
  await page.goto("/");
  await page.locator("[data-discovery-filter=official-source-verified]").click();
  const cards = page.getByTestId("pick-card");
  await expect(cards.first()).toBeVisible();
  const statuses = await page.getByTestId("discovery-status").allTextContents();
  expect(statuses.length).toBeGreaterThan(0);
  for (const s of statuses) expect(s).toBe("Official source verified");
});

test("every pick dossier and demo-page route responds", async ({ request }) => {
  const enrichments = JSON.parse(readFileSync(new URL("../src/data/enrichments.json", import.meta.url), "utf8"));
  const demoPages = JSON.parse(readFileSync(new URL("../src/data/demo-pages.json", import.meta.url), "utf8"));
  expect(enrichments).toHaveLength(100);
  expect(picks).toHaveLength(100);
  for (const p of picks) {
    const res = await request.get(`/picks/${p.slug}/`);
    expect(res.status(), p.slug).toBe(200);
  }
  for (const d of demoPages) {
    const res = await request.get(`/pages/${d.id}/`);
    expect(res.status(), d.id).toBe(200);
  }
});

test("all 11 static designs open at their final URL with assets", async ({ page, request }) => {
  for (const slug of slugs) {
    const errors = collectErrors(page);
    const res = await page.goto(`/d/${slug}/`);
    expect(res?.status(), slug).toBe(200);
    await expect(page.locator("body")).not.toBeEmpty();
    expect(errors, slug).toEqual([]);
  }
  // a kickgent inner page and a shared asset
  expect((await request.get("/d/kickgent/about/")).status()).toBe(200);
  expect((await request.get("/d/kickgent/assets/site-pages.css")).status()).toBe(200);
});

test("preview page embeds the design and toggles devices", async ({ page }) => {
  await page.goto("/designs/obsidian/");
  const frame = page.locator("iframe");
  await expect(frame).toHaveAttribute("src", "/d/obsidian/");
  await page.getByRole("button", { name: "Mobile" }).click();
  await expect(page.getByRole("button", { name: "Mobile" })).toHaveAttribute("aria-pressed", "true");
  const box = await frame.boundingBox();
  expect(box.width).toBeLessThanOrEqual(391);
  const res = await page.request.get("/designs/not-a-design/");
  expect(res.status()).toBe(404);
});

test("starter page works", async ({ page }) => {
  const errors = collectErrors(page);
  const res = await page.goto("/starter/");
  expect(res?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.waitForTimeout(500);
  expect(errors).toEqual([]);
});

for (const [w, h] of [[1440, 900], [390, 844]]) {
  test(`no horizontal overflow at ${w}px`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: h });
    await page.goto("/");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await page.goto("/designs/obsidian/");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });
}

test("keyboard focus is visible on the filter tabs", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab"); // skip link
  await page.keyboard.press("Tab");
  const outline = await page.evaluate(() => getComputedStyle(document.activeElement).outlineStyle);
  expect(outline).not.toBe("none");
});
