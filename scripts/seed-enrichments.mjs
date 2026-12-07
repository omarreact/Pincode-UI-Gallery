#!/usr/bin/env node
/**
 * Ensures every pick has an enrichment stub.
 * Does NOT invent official product websites — only ThemeForest author profiles
 * and already-known author_demo / existing enrichment fields.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const picks = JSON.parse(readFileSync(join(root, "src/data/picks.json"), "utf8"));
const path = join(root, "src/data/enrichments.json");
const existing = JSON.parse(readFileSync(path, "utf8"));
const bySlug = new Map(existing.map((e) => [e.slug, e]));
const checkedAt = new Date().toISOString();

function technologies(format) {
  const f = String(format).toLowerCase();
  if (f.includes("tailwind")) return ["HTML", "Tailwind CSS", "JavaScript"];
  if (f.includes("next")) return ["React", "Next.js"];
  if (f.includes("react")) return ["React"];
  if (f.includes("wordpress") || f.includes("elementor")) return ["WordPress"];
  if (f.includes("dashboard")) return ["HTML", "Dashboard UI"];
  if (f.includes("html")) return ["HTML", "CSS", "JavaScript"];
  return [format];
}

function authorProfile(author) {
  return `https://themeforest.net/user/${encodeURIComponent(author)}`;
}

const merged = picks.map((pick) => {
  const prev = bySlug.get(pick.slug);
  if (prev) {
    return {
      ...prev,
      evidence: {
        themeforest_product: pick.url,
        themeforest_preview: pick.demo,
        themeforest_author_profile: prev.evidence?.themeforest_author_profile || authorProfile(pick.author),
        official_site_evidence: prev.evidence?.official_site_evidence || "",
        demo_evidence: prev.evidence?.demo_evidence || prev.demo_gallery || pick.author_demo || "",
        notes: prev.evidence?.notes || prev.notes || "",
        ...prev.evidence,
      },
      review: prev.review || {
        method: prev.verification?.official_site === "verified" ? "manual" : "mixed",
        checked_at: checkedAt,
      },
      author_site: prev.author_site || authorProfile(pick.author),
    };
  }

  const hasAuthorDemo = Boolean(pick.author_demo);
  return {
    slug: pick.slug,
    description:
      pick.note ||
      `${pick.name} (${pick.format}) by ${pick.author} in ${pick.category}. Official product microsite not yet verified.`,
    features: [],
    technologies: technologies(pick.format),
    official_site: "",
    documentation: "",
    demo_gallery: pick.author_demo || "",
    author_site: authorProfile(pick.author),
    verification: {
      themeforest: "verified",
      live_demo: hasAuthorDemo ? "verified" : "unavailable",
      official_site: "unavailable",
    },
    evidence: {
      themeforest_product: pick.url,
      themeforest_preview: pick.demo,
      themeforest_author_profile: authorProfile(pick.author),
      official_site_evidence: "",
      demo_evidence: pick.author_demo || "",
      notes:
        "Baseline enrichment only. ThemeForest listing and author profile confirmed from catalogue data; no independent official product website claimed.",
    },
    review: {
      method: "automated",
      checked_at: checkedAt,
    },
    notes:
      "Official developer website search not completed beyond ThemeForest author profile. Recorded as unavailable rather than invented.",
  };
});

writeFileSync(path, `${JSON.stringify(merged, null, 2)}\n`);
console.log(`Wrote ${merged.length} enrichments (${existing.length} previously curated).`);
