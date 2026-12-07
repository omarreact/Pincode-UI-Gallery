import Link from "next/link";
import { Gallery } from "@/components/Gallery";
import { designs } from "@/data/designs";
import { demoPages } from "@/lib/discovery";
import { picks } from "@/lib/picks";

export default function Home() {
  const total = designs.length + picks.length;
  return (
    <>
      <header className="mx-auto w-full max-w-7xl px-5 pb-12 pt-16 sm:px-8 sm:pt-24">
        <p className="text-sm text-muted">Pincode UI Gallery</p>
        <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl">
          Pick a homepage layout, then pour the client’s content into it.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
          {designs.length} finished homepage designs you can open and reuse, plus {picks.length} ThemeForest layouts
          shortlisted for rebuilds — with {demoPages.length} individual demo pages matched to broker and fintech content.
        </p>
        <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-6">
          <div>
            <dt className="text-sm text-muted">Working homepages</dt>
            <dd className="text-3xl font-semibold">{designs.length}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">ThemeForest picks</dt>
            <dd className="text-3xl font-semibold">{picks.length}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Matched demo pages</dt>
            <dd className="text-3xl font-semibold">{demoPages.length}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">In the library</dt>
            <dd className="text-3xl font-semibold">{total}</dd>
          </div>
        </dl>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/pages/" className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-ink">
            Matched demo pages
          </Link>
          <a href="#library-heading" className="rounded-full border border-line px-6 py-3 text-sm font-semibold">
            Browse the library
          </a>
          <a
            href="/starter/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-line px-6 py-3 text-sm font-semibold"
          >
            Open the starter page <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>
      <main id="main">
        <Gallery designs={designs} picks={picks} />
      </main>
      <footer className="border-t border-line px-5 py-10 text-sm text-muted sm:px-8">
        <p className="mx-auto max-w-7xl leading-relaxed">
          ThemeForest entries are links to public listings and previews. No ThemeForest images, code or text are copied
          here. A layout is rebuilt only from a template you have bought, or as an original page inspired by its structure.
        </p>
      </footer>
    </>
  );
}
