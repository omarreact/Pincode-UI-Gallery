#!/usr/bin/env node
// Validates src/data/picks.json: shape, uniqueness and URL formats.
import { readFileSync } from "node:fs";

const picks = JSON.parse(readFileSync(new URL("../src/data/picks.json", import.meta.url), "utf8"));
const errors = [];
const fail = (m) => errors.push(m);

if (!Array.isArray(picks) || picks.length !== 100) fail(`Expected exactly 100 picks, found ${Array.isArray(picks) ? picks.length : "non-array"}.`);

const required = ["slug", "name", "category", "format", "author", "url", "note", "status", "demo", "author_demo"];
const slugs = new Set();
const urls = new Set();
const itemUrl = /^https:\/\/themeforest\.net\/item\/([a-z0-9-]+)\/(\d+)$/;
const demoUrl = /^https:\/\/preview\.themeforest\.net\/item\/([a-z0-9-]+)\/full_screen_preview\/(\d+)$/;

(Array.isArray(picks) ? picks : []).forEach((p, i) => {
  const at = `#${i + 1} (${p?.name ?? "?"})`;
  for (const k of required) if (typeof p[k] !== "string") fail(`${at}: "${k}" must be a string.`);
  for (const k of ["slug", "name", "category", "format", "author", "url", "demo"]) if (!p[k]) fail(`${at}: "${k}" is empty.`);
  if (slugs.has(p.slug)) fail(`${at}: duplicate slug ${p.slug}.`);
  if (urls.has(p.url)) fail(`${at}: duplicate url ${p.url}.`);
  slugs.add(p.slug);
  urls.add(p.url);
  const a = itemUrl.exec(p.url ?? "");
  const b = demoUrl.exec(p.demo ?? "");
  if (!a) fail(`${at}: url is not a ThemeForest item URL.`);
  if (!b) fail(`${at}: demo is not a ThemeForest full-screen preview URL.`);
  if (a && b && (a[1] !== b[1] || a[2] !== b[2])) fail(`${at}: demo does not match the item url.`);
  if (!["awaiting-source", "converted"].includes(p.status)) fail(`${at}: invalid status ${p.status}.`);
  if (p.author_demo && !/^https:\/\//.test(p.author_demo)) fail(`${at}: author_demo must be https or empty.`);
});

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`Validated ${picks.length} ThemeForest picks.`);
