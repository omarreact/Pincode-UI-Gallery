import enrichmentsData from "@/data/enrichments.json";
import demoPagesData from "@/data/demo-pages.json";
import { picks, type Pick } from "@/lib/picks";

export type SourceStatus =
  | "verified-official-source"
  | "verified-themeforest-product"
  | "verified-live-demo"
  | "public-source-available"
  | "source-not-available"
  | "unverified";

export type VerifyFlag = "verified" | "unverified" | "unavailable";

export interface SourceEvidence {
  themeforest_product?: string;
  themeforest_preview?: string;
  themeforest_author_profile?: string;
  official_site_evidence?: string;
  demo_evidence?: string;
  notes?: string;
}

export interface Enrichment {
  slug: string;
  description: string;
  features: string[];
  technologies: string[];
  official_site: string;
  documentation: string;
  demo_gallery: string;
  author_site: string;
  verification: {
    themeforest: VerifyFlag;
    live_demo: VerifyFlag;
    official_site: VerifyFlag;
  };
  /** How the official/demo identity was established. */
  evidence?: SourceEvidence;
  /** Manual curator review vs automated link check. */
  review?: {
    method: "manual" | "automated" | "mixed";
    checked_at?: string;
  };
  notes?: string;
}

export interface DemoPage {
  id: string;
  pick_slug?: string;
  design_slug?: string;
  title: string;
  url: string;
  page_type: string;
  design_categories: string[];
  match_topics: string[];
  why_selected: string;
  source_status: SourceStatus;
  stack_notes: string;
  view_source: string;
}

/** Faceted discovery progress — separate from Pick.status rebuild flag. */
export interface DiscoveryFacets {
  themeforestProduct: VerifyFlag;
  officialAuthorSite: VerifyFlag;
  authorDemo: VerifyFlag;
  innerPagesDiscovered: number;
  rebuildAvailable: boolean;
}

export type DiscoveryCardStatus =
  | "converted"
  | "official-source-verified"
  | "author-demo-verified"
  | "themeforest-verified"
  | "awaiting-source";

export interface EnrichedPick extends Pick {
  enrichment?: Enrichment;
  demoPages: DemoPage[];
  hasDiscovery: boolean;
  facets: DiscoveryFacets;
  cardStatus: DiscoveryCardStatus;
  cardStatusLabel: string;
}

export const enrichments = enrichmentsData as Enrichment[];
export const demoPages = demoPagesData as DemoPage[];

const enrichmentBySlug = new Map(enrichments.map((e) => [e.slug, e]));

export const MATCH_TOPICS = [
  "Forex White Label",
  "MT4 White Label",
  "MT5 White Label",
  "Forex Liquidity",
  "Forex CRM",
  "Trading Platforms",
  "Broker Solutions",
  "Payment Automation",
] as const;

export const DESIGN_CATEGORIES = [
  "SaaS",
  "Fintech",
  "Forex",
  "Financial Services",
  "Technology",
  "Corporate",
  "Agency",
  "Portfolio",
  "E-commerce",
  "Education",
  "Healthcare",
  "Real Estate",
  "Landing Pages",
  "Pricing Pages",
  "Product Pages",
  "Inner Pages",
] as const;

export function getEnrichment(slug: string) {
  return enrichmentBySlug.get(slug);
}

export function getDemoPagesForPick(slug: string) {
  return demoPages.filter((p) => p.pick_slug === slug);
}

export function discoveryCount() {
  return {
    enrichments: enrichments.length,
    demoPages: demoPages.length,
    matchedTopics: MATCH_TOPICS.length,
  };
}

export function getDemoPage(id: string) {
  return demoPages.find((p) => p.id === id);
}

export function themeForestAuthorProfile(author: string) {
  const handle = author.trim();
  if (!handle) return "";
  return `https://themeforest.net/user/${encodeURIComponent(handle)}`;
}

export function deriveFacets(pick: Pick, enrichment?: Enrichment, pages: DemoPage[] = []): DiscoveryFacets {
  const rebuildAvailable = pick.status === "converted";
  const themeforestProduct: VerifyFlag =
    enrichment?.verification.themeforest ?? (pick.url ? "verified" : "unverified");
  const officialAuthorSite: VerifyFlag = enrichment?.verification.official_site ?? "unavailable";
  const hasAuthorDemo = Boolean(pick.author_demo || enrichment?.demo_gallery);
  // ThemeForest iframe preview alone is NOT an author demo.
  const authorDemo: VerifyFlag =
    enrichment?.verification.live_demo ?? (hasAuthorDemo ? "verified" : "unavailable");

  return {
    themeforestProduct,
    officialAuthorSite,
    authorDemo,
    innerPagesDiscovered: pages.length,
    rebuildAvailable,
  };
}

export function deriveCardStatus(facets: DiscoveryFacets): DiscoveryCardStatus {
  // Rebuild availability stays a first-class signal, then discovery progress.
  if (facets.rebuildAvailable) return "converted";
  if (facets.officialAuthorSite === "verified") return "official-source-verified";
  if (facets.authorDemo === "verified" || facets.innerPagesDiscovered > 0) return "author-demo-verified";
  if (facets.themeforestProduct === "verified") return "themeforest-verified";
  return "awaiting-source";
}

export function cardStatusLabel(status: DiscoveryCardStatus) {
  switch (status) {
    case "converted":
      return "Converted rebuild";
    case "official-source-verified":
      return "Official source verified";
    case "author-demo-verified":
      return "Author demo verified";
    case "themeforest-verified":
      return "ThemeForest verified";
    default:
      return "Awaiting source";
  }
}

export function enrichPick(pick: Pick): EnrichedPick {
  const enrichment = getEnrichment(pick.slug);
  const pages = getDemoPagesForPick(pick.slug);
  const facets = deriveFacets(pick, enrichment, pages);
  const cardStatus = deriveCardStatus(facets);
  return {
    ...pick,
    enrichment,
    demoPages: pages,
    hasDiscovery: Boolean(enrichment) || pages.length > 0,
    facets,
    cardStatus,
    cardStatusLabel: cardStatusLabel(cardStatus),
  };
}

export function getEnrichedPick(slug: string): EnrichedPick | undefined {
  const pick = picks.find((p) => p.slug === slug);
  return pick ? enrichPick(pick) : undefined;
}

export function getEnrichedPicks(): EnrichedPick[] {
  return picks.map(enrichPick);
}

export function authorDemoFor(pick: Pick, enrichment?: Enrichment) {
  if (pick.author_demo) return pick.author_demo;
  return enrichment?.demo_gallery || "";
}

export function sourceStatusLabel(status: SourceStatus) {
  switch (status) {
    case "verified-official-source":
      return "Verified Official Source";
    case "verified-themeforest-product":
      return "Verified ThemeForest Product";
    case "verified-live-demo":
      return "Verified Live Demo";
    case "public-source-available":
      return "Public Source Available";
    case "source-not-available":
      return "Source Not Available";
    default:
      return "Unverified";
  }
}

export function absoluteOrLocal(url: string) {
  return url.startsWith("http") || url.startsWith("/") ? url : `https://${url}`;
}

export function formatTechnologies(format: string): string[] {
  const f = format.toLowerCase();
  if (f.includes("tailwind")) return ["HTML", "Tailwind CSS", "JavaScript"];
  if (f.includes("next")) return ["React", "Next.js"];
  if (f.includes("react")) return ["React"];
  if (f.includes("wordpress") || f.includes("elementor")) return ["WordPress"];
  if (f.includes("dashboard")) return ["HTML", "Dashboard UI"];
  if (f.includes("html")) return ["HTML", "CSS", "JavaScript"];
  return [format];
}
