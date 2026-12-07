import enrichmentsData from "@/data/enrichments.json";
import demoPagesData from "@/data/demo-pages.json";
import { picks, type Pick } from "@/lib/picks";

export type VerificationLevel =
  | "verified"
  | "unverified"
  | "unavailable"
  | "verified-official-source"
  | "verified-themeforest-product"
  | "verified-live-demo"
  | "public-source-available"
  | "source-not-available";

export type SourceStatus =
  | "verified-official-source"
  | "verified-themeforest-product"
  | "verified-live-demo"
  | "public-source-available"
  | "source-not-available"
  | "unverified";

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
    themeforest: "verified" | "unverified";
    live_demo: "verified" | "unverified";
    official_site: "verified" | "unverified" | "unavailable";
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

export interface EnrichedPick extends Pick {
  enrichment?: Enrichment;
  demoPages: DemoPage[];
  hasDiscovery: boolean;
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

export function getEnrichedPick(slug: string): EnrichedPick | undefined {
  const pick = picks.find((p) => p.slug === slug);
  if (!pick) return undefined;
  const enrichment = getEnrichment(slug);
  return {
    ...pick,
    enrichment,
    demoPages: getDemoPagesForPick(slug),
    hasDiscovery: Boolean(enrichment) || getDemoPagesForPick(slug).length > 0,
  };
}

export function getEnrichedPicks(): EnrichedPick[] {
  return picks.map((pick) => {
    const enrichment = getEnrichment(pick.slug);
    const pages = getDemoPagesForPick(pick.slug);
    return {
      ...pick,
      enrichment,
      demoPages: pages,
      hasDiscovery: Boolean(enrichment) || pages.length > 0,
    };
  });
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
