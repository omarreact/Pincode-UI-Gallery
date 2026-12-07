import type { Metadata } from "next";
import Link from "next/link";
import { PagesBrowser } from "@/components/PagesBrowser";
import { demoPages } from "@/lib/discovery";

export const metadata: Metadata = {
  title: "Matched demo pages — Pincode UI Gallery",
  description:
    "Individual ThemeForest-author demo pages and gallery rebuilds matched to Forex white-label, CRM, liquidity and payment content.",
};

export default function PagesIndex() {
  return (
    <>
      <header className="mx-auto w-full max-w-7xl px-5 pb-10 pt-16 sm:px-8 sm:pt-20">
        <p className="text-sm text-muted">
          <Link href="/" className="hover:text-ink">
            Gallery
          </Link>{" "}
          / Demo pages
        </p>
        <h1 id="pages-heading" className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
          Individual pages matched to broker content
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
          Browse verified official demos and in-repo rebuilds by topic — Forex CRM, MT4/MT5 white label, liquidity,
          payments — instead of treating an entire ThemeForest theme as one design.
        </p>
      </header>
      <main id="main">
        <PagesBrowser pages={demoPages} />
      </main>
    </>
  );
}
