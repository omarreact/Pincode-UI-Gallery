#!/usr/bin/env node
/**
 * Validates enrichments.json + demo-pages.json against picks.json.
 * Optional HTTP checks: set DISCOVERY_HTTP=1 (or CI_DISCOVERY_HTTP=1).
 * HTTP reachability never auto-promotes a site to "official".
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const picks = JSON.parse(readFileSync(join(root, "src/data/picks.json"), "utf8"));
const enrichments = JSON.parse(readFileSync(join(root, "src/data/enrichments.json"), "utf8"));
const demoPages = JSON.parse(readFileSync(join(root, "src/data/demo-pages.json"), "utf8"));
const pickSlugs = new Set(picks.map((p) => p.slug));
const errors = [];
const warnings = [];
const fail = (m) => errors.push(m);
const warn = (m) => warnings.push(m);

const verificationOk = new Set(["verified", "unverified", "unavailable"]);
const sourceOk = new Set([
  "verified-official-source",
  "verified-themeforest-product",
  "verified-live-demo",
  "public-source-available",
  "source-not-available",
  "unverified",
]);
const reviewMethods = new Set(["manual", "automated", "mixed"]);

function assertHttpsOrEmpty(label, value) {
  if (value && !/^https:\/\//.test(value)) fail(`${label} must be https or empty`);
}

function isValidHttpUrl(value) {
  try {
    const u = new URL(value);
    return u.protocol === "https:" || u.protocol === "http:";
  } catch {
    return false;
  }
}

const enrichmentSlugs = new Set();
for (const e of enrichments) {
  if (!e.slug || !pickSlugs.has(e.slug)) fail(`enrichment slug missing from picks: ${e?.slug}`);
  if (enrichmentSlugs.has(e.slug)) fail(`duplicate enrichment for ${e.slug}`);
  enrichmentSlugs.add(e.slug);
  if (!Array.isArray(e.features) || !Array.isArray(e.technologies)) fail(`${e.slug}: features/technologies must be arrays`);
  if (!e.verification) fail(`${e.slug}: missing verification`);
  else {
    for (const key of ["themeforest", "live_demo", "official_site"]) {
      if (!verificationOk.has(e.verification[key])) fail(`${e.slug}: invalid verification.${key}`);
    }
  }
  for (const urlKey of ["official_site", "documentation", "demo_gallery", "author_site"]) {
    assertHttpsOrEmpty(`${e.slug}: ${urlKey}`, e[urlKey]);
  }
  if (e.verification.official_site === "verified" && !e.official_site) {
    fail(`${e.slug}: official_site marked verified but URL is empty`);
  }
  if (e.verification.official_site === "verified" && !e.evidence?.official_site_evidence && !e.evidence?.notes) {
    warn(`${e.slug}: official_site verified without evidence field (recommended)`);
  }
  if (e.review?.method && !reviewMethods.has(e.review.method)) fail(`${e.slug}: invalid review.method`);
}

const pageIds = new Set();
for (const p of demoPages) {
  if (!p.id) fail("demo page missing id");
  if (pageIds.has(p.id)) fail(`duplicate demo page id ${p.id}`);
  pageIds.add(p.id);
  if (p.pick_slug && !pickSlugs.has(p.pick_slug)) fail(`${p.id}: unknown pick_slug ${p.pick_slug}`);
  if (!p.pick_slug && !p.design_slug) fail(`${p.id}: needs pick_slug or design_slug`);
  if (!p.title || !p.url || !p.page_type) fail(`${p.id}: title/url/page_type required`);
  if (!sourceOk.has(p.source_status)) fail(`${p.id}: invalid source_status`);
  if (!Array.isArray(p.design_categories) || !Array.isArray(p.match_topics)) fail(`${p.id}: categories/topics must be arrays`);
  if (p.url.startsWith("http") && !/^https:\/\//.test(p.url)) fail(`${p.id}: external url must be https`);
  if (p.url.startsWith("http") && !isValidHttpUrl(p.url)) fail(`${p.id}: invalid url`);
  if (p.view_source && p.view_source.startsWith("view-source:") && !p.view_source.startsWith("view-source:https://")) {
    fail(`${p.id}: view_source must use https when external`);
  }
}

async function checkUrl(url) {
  const started = Date.now();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12_000);
  try {
    let res = await fetch(url, {
      method: "HEAD",
      redirect: "follow",
      signal: controller.signal,
      headers: { "user-agent": "PincodeUIGallery-DiscoveryCheck/1.0" },
    });
    // Some hosts reject HEAD.
    if (res.status === 405 || res.status === 403 || res.status === 400) {
      res = await fetch(url, {
        method: "GET",
        redirect: "follow",
        signal: controller.signal,
        headers: { "user-agent": "PincodeUIGallery-DiscoveryCheck/1.0" },
      });
    }
    return {
      url,
      ok: res.ok,
      status: res.status,
      canonical: res.url,
      redirected: res.redirected || res.url !== url,
      ms: Date.now() - started,
      checked_at: new Date().toISOString(),
      method: "automated",
    };
  } catch (err) {
    return {
      url,
      ok: false,
      status: 0,
      canonical: "",
      redirected: false,
      ms: Date.now() - started,
      checked_at: new Date().toISOString(),
      method: "automated",
      error: String(err?.message || err),
    };
  } finally {
    clearTimeout(timer);
  }
}

async function runHttpChecks() {
  const urls = new Set();
  for (const e of enrichments) {
    for (const key of ["official_site", "documentation", "demo_gallery", "author_site"]) {
      if (e[key]) urls.add(e[key]);
    }
  }
  for (const p of demoPages) {
    if (p.url.startsWith("https://")) urls.add(p.url);
  }
  for (const p of picks) {
    if (p.url) urls.add(p.url);
    if (p.demo) urls.add(p.demo);
    if (p.author_demo) urls.add(p.author_demo);
  }

  const list = [...urls];
  const results = [];
  const concurrency = 6;
  let i = 0;
  async function worker() {
    while (i < list.length) {
      const idx = i++;
      results[idx] = await checkUrl(list[idx]);
    }
  }
  await Promise.all(Array.from({ length: concurrency }, () => worker()));

  const outDir = join(root, "tools");
  mkdirSync(outDir, { recursive: true });
  const reportPath = join(outDir, "discovery-http-report.json");
  writeFileSync(
    reportPath,
    JSON.stringify(
      {
        generated_at: new Date().toISOString(),
        note: "Reachability does not prove official authorship. Manual evidence remains required for official_site=verified.",
        results,
      },
      null,
      2,
    ),
  );

  const broken = results.filter((r) => !r.ok);
  for (const r of broken.slice(0, 25)) {
    warn(`HTTP ${r.status || "ERR"} ${r.url}${r.error ? ` (${r.error})` : ""}`);
  }
  if (broken.length > 25) warn(`…and ${broken.length - 25} more unreachable URLs (see tools/discovery-http-report.json)`);
  console.log(`HTTP-checked ${results.length} URLs; ${broken.length} unreachable. Report: tools/discovery-http-report.json`);
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

console.log(`Validated ${enrichments.length} enrichments and ${demoPages.length} demo pages.`);
if (warnings.length) console.warn(warnings.join("\n"));

const doHttp =
  process.env.DISCOVERY_HTTP === "1" ||
  process.env.CI_DISCOVERY_HTTP === "1" ||
  process.argv.includes("--http");
if (doHttp) {
  await runHttpChecks();
} else {
  console.log("Skipped HTTP checks (pass --http or set DISCOVERY_HTTP=1 to enable).");
}
