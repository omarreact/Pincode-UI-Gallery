import type { MetadataRoute } from "next";
import { designs } from "@/data/designs";
import { demoPages } from "@/lib/discovery";
import { picks } from "@/lib/picks";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://pincode-ui-gallery.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${base}/` },
    { url: `${base}/pages/` },
    ...designs.map((d) => ({ url: `${base}/designs/${d.slug}/` })),
    ...picks.map((p) => ({ url: `${base}/picks/${p.slug}/` })),
    ...demoPages.map((p) => ({ url: `${base}/pages/${p.id}/` })),
  ];
}
