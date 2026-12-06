import picksData from "@/data/picks.json";

export type PickStatus = "awaiting-source" | "converted";

export interface Pick {
  slug: string;
  name: string;
  category: string;
  format: string;
  author: string;
  url: string;
  note: string;
  status: PickStatus;
  demo: string;
  author_demo: string;
}

export const picks = picksData as Pick[];

/** Hue per category so ThemeForest cards are distinguishable without ThemeForest imagery. */
export const categoryHue: Record<string, number> = {
  "Forex & Trading": 150,
  "Banking & Fintech": 205,
  Crypto: 275,
  "SaaS & Startup": 330,
  "IT & Technology": 190,
  "Consulting & Business": 40,
  "Digital Agency": 10,
  "Streaming & Media": 350,
  "Education & ERP": 95,
};

export const hueFor = (category: string) => categoryHue[category] ?? 220;
