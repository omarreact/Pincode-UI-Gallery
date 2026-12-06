import type { MetadataRoute } from "next";
import { designs } from "@/data/designs";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://pincode-ui-gallery.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${base}/` },
    ...designs.map((d) => ({ url: `${base}/designs/${d.slug}/` })),
  ];
}
