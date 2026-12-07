#!/usr/bin/env node
// Validates enrichments.json and demo-pages.json against picks.json.
import { readFileSync } from "node:fs";

const picks = JSON.parse(readFileSync(new URL("../src/data/picks.json", import.meta.url), "utf8"));
const enrichments = JSON.parse(readFileSync(new URL("../src/data/enrichments.json", import.meta.url), "utf8"));
const demoPages = JSON.parse(readFileSync(new URL("../src/data/demo-pages.json", import.meta.url), "utf8"));
const pickSlugs = new Set(picks.map((p) => p.slug));
const errors = [];
const fail = (m) => errors.push(m);

const verificationOk = new Set(["verified", "unverified", "unavailable"]);
const sourceOk = new Set([
  "verified-official-source",
  "verified-themeforest-product",
  "verified-live-demo",
  "public-source-available",
  "source-not-available",
  "unverified",
]);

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
    const v = e[urlKey];
    if (v && !/^https:\/\//.test(v)) fail(`${e.slug}: ${urlKey} must be https or empty`);
  }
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
  if (p.view_source && p.view_source.startsWith("view-source:") && !p.view_source.startsWith("view-source:https://")) {
    fail(`${p.id}: view_source must use https when external`);
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`Validated ${enrichments.length} enrichments and ${demoPages.length} demo pages.`);
