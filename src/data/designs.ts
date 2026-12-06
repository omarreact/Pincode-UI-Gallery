export type DesignFamily = "original" | "reference";

export interface Design {
  slug: string;
  name: string;
  family: DesignFamily;
  tone: string;
  description: string;
  tags: string[];
  accent: string;
}

/** The 11 standalone homepage designs served from /d/<slug>/. */
export const designs: Design[] = [
  {
    "slug": "obsidian",
    "name": "Obsidian Exchange",
    "family": "original",
    "tone": "Dark / Technical",
    "description": "Trading-terminal precision. A sophisticated, dark institutional identity with cyan highlights and a live-market-inspired composition.",
    "tags": [
      "Dark fintech",
      "Technical",
      "Teal"
    ],
    "accent": "#2dd4bf"
  },
  {
    "slug": "atelier",
    "name": "Atelier Capital",
    "family": "original",
    "tone": "Warm / Editorial",
    "description": "Warm, editorial luxury with serif typography, understated architectural shapes, and a consultative brand voice.",
    "tags": [
      "Editorial",
      "Luxury",
      "Warm"
    ],
    "accent": "#d6a77a"
  },
  {
    "slug": "gridlock",
    "name": "Gridlock",
    "family": "original",
    "tone": "Bold / Brutalist",
    "description": "Oversized type, acid-lime surfaces, hard borders, and a sharp challenger-brand point of view.",
    "tags": [
      "Neo-brutalist",
      "High contrast",
      "Lime"
    ],
    "accent": "#c6f35b"
  },
  {
    "slug": "northstar",
    "name": "Northstar OS",
    "family": "original",
    "tone": "Calm / Professional",
    "description": "Refined Swiss-style product design with clean blue-white surfaces and an organized B2B dashboard.",
    "tags": [
      "SaaS",
      "Minimal",
      "Blue"
    ],
    "accent": "#4f7cff"
  },
  {
    "slug": "pulseworks",
    "name": "Pulseworks",
    "family": "original",
    "tone": "Vibrant / Human",
    "description": "A playful modern fintech direction with coral, warm yellow, soft forms, and modular product components.",
    "tags": [
      "Colorful",
      "Friendly",
      "Coral"
    ],
    "accent": "#ff6b5b"
  },
  {
    "slug": "tradenova",
    "name": "TradeNova",
    "family": "reference",
    "tone": "Dark / Institutional",
    "description": "A high-energy dark trading theme with electric-blue glows, terminal-style visuals, and institutional presence.",
    "tags": [
      "Trading",
      "Dark",
      "Blue"
    ],
    "accent": "#3b82f6"
  },
  {
    "slug": "fyntic",
    "name": "Fyntic",
    "family": "reference",
    "tone": "Futuristic / Cosmic",
    "description": "Cosmic near-black styling, electric-blue light, and an otherworldly technology-first atmosphere.",
    "tags": [
      "Cosmic",
      "AI-inspired",
      "Blue"
    ],
    "accent": "#5b8cff"
  },
  {
    "slug": "fexiva",
    "name": "Fexiva",
    "family": "reference",
    "tone": "Modern / Finance App",
    "description": "Emerald gradients, dimensional glass panels, and a detailed mobile-finance-product visual language.",
    "tags": [
      "Fintech",
      "Mobile",
      "Emerald"
    ],
    "accent": "#34d399"
  },
  {
    "slug": "ideck",
    "name": "Ideck",
    "family": "reference",
    "tone": "Minimal / High Contrast",
    "description": "Monochrome canvas, bright lime highlights, and confident product-first display typography.",
    "tags": [
      "Minimal",
      "Dark",
      "Lime"
    ],
    "accent": "#c6f35b"
  },
  {
    "slug": "kickgent",
    "name": "Kickgent",
    "family": "reference",
    "tone": "Dark / Purple",
    "description": "Violet light rays and carefully layered dashboard windows deliver an immersive SaaS aesthetic.",
    "tags": [
      "Gradient",
      "Dark",
      "Purple"
    ],
    "accent": "#a78bfa"
  },
  {
    "slug": "flowvy",
    "name": "Flowvy",
    "family": "reference",
    "tone": "Light / Airy",
    "description": "Soft lavender gradients, floating white surfaces, and a calm productivity-workspace feel.",
    "tags": [
      "Light",
      "Productivity",
      "Lavender"
    ],
    "accent": "#b9a7ff"
  }
];
