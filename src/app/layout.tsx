import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://pincode-ui-gallery.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Pincode UI Gallery — homepage layouts for client sites",
  description:
    "Homepage designs plus ThemeForest discovery: official author demos and individual pages matched to Forex white-label, CRM, liquidity and payment content.",
  openGraph: {
    title: "Pincode UI Gallery",
    description: "Design discovery for broker and fintech homepage layouts.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#070d17",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-ink"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
