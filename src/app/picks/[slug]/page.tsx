import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { DemoPageCard } from "@/components/DemoPageCard";
import { SourceBadge } from "@/components/SourceBadge";
import {
  authorDemoFor,
  getEnrichedPick,
  getEnrichedPicks,
  type SourceStatus,
} from "@/lib/discovery";
import { hueFor } from "@/lib/picks";

export const dynamicParams = false;

export function generateStaticParams() {
  return getEnrichedPicks().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const pick = getEnrichedPick(slug);
  return pick
    ? {
        title: `${pick.name} — ThemeForest discovery`,
        description: pick.enrichment?.description || pick.note || `${pick.name} by ${pick.author}`,
      }
    : {};
}

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

function verificationToStatus(
  value: "verified" | "unverified" | "unavailable",
  kind: "official" | "demo" | "tf",
): SourceStatus {
  if (kind === "tf" && value === "verified") return "verified-themeforest-product";
  if (kind === "demo" && value === "verified") return "verified-live-demo";
  if (kind === "official" && value === "verified") return "verified-official-source";
  if (value === "unavailable") return "source-not-available";
  return "unverified";
}

export default async function PickDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const pick = getEnrichedPick(slug);
  if (!pick) notFound();
  const { enrichment, demoPages } = pick;
  const authorDemo = authorDemoFor(pick, enrichment);
  const hue = hueFor(pick.category);

  return (
    <div className="min-h-screen">
      <header className="border-b border-line">
        <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8">
          <p className="text-sm text-muted">
            <Link href="/" className="hover:text-ink">
              Gallery
            </Link>{" "}
            / ThemeForest / {pick.name}
          </p>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm text-muted">
                {pick.category} · {pick.format} · {pick.author}
              </p>
              <h1 className="mt-2 text-4xl font-semibold tracking-tight">{pick.name}</h1>
            </div>
            <span
              data-testid="discovery-status"
              className="rounded-full px-3 py-1 text-xs font-medium text-black"
              style={{ background: `hsl(${hue} 70% 55%)` }}
            >
              {pick.cardStatusLabel}
            </span>
          </div>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted">
            {enrichment?.description || pick.note || `${pick.category} home page layout by ${pick.author}.`}
          </p>
          <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="text-xs text-muted">ThemeForest product</dt>
              <dd className="mt-1 text-sm font-medium">{pick.facets.themeforestProduct}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Official author site</dt>
              <dd className="mt-1 text-sm font-medium">{pick.facets.officialAuthorSite}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Author demo</dt>
              <dd className="mt-1 text-sm font-medium">{pick.facets.authorDemo}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Inner pages / rebuild</dt>
              <dd className="mt-1 text-sm font-medium">
                {pick.facets.innerPagesDiscovered} pages ·{" "}
                {pick.facets.rebuildAvailable ? "rebuild ready" : "rebuild awaiting"}
              </dd>
            </div>
          </dl>
        </div>
      </header>

      <main id="main" className="mx-auto max-w-5xl px-5 py-12 sm:px-8">
        <section className="grid gap-4 sm:grid-cols-2">
          <a href={pick.url} {...ext} className="rounded-2xl border border-line bg-surface p-5 hover:border-muted">
            <p className="text-sm text-muted">ThemeForest product</p>
            <p className="mt-2 font-medium text-accent">Open listing ↗</p>
          </a>
          <a href={pick.demo} {...ext} className="rounded-2xl border border-line bg-surface p-5 hover:border-muted">
            <p className="text-sm text-muted">ThemeForest live preview</p>
            <p className="mt-2 font-medium text-accent">Open preview ↗</p>
          </a>
          {enrichment?.official_site ? (
            <a
              href={enrichment.official_site}
              {...ext}
              className="rounded-2xl border border-line bg-surface p-5 hover:border-muted"
            >
              <p className="text-sm text-muted">Official theme / product site</p>
              <p className="mt-2 break-all font-medium text-accent">{enrichment.official_site} ↗</p>
            </a>
          ) : (
            <div className="rounded-2xl border border-line bg-surface p-5">
              <p className="text-sm text-muted">Official theme / product site</p>
              <p className="mt-2 font-medium">Unavailable / unverified</p>
            </div>
          )}
          {authorDemo ? (
            <a href={authorDemo} {...ext} className="rounded-2xl border border-line bg-surface p-5 hover:border-muted">
              <p className="text-sm text-muted">Author demo / gallery</p>
              <p className="mt-2 break-all font-medium text-accent">{authorDemo} ↗</p>
            </a>
          ) : (
            <div className="rounded-2xl border border-line bg-surface p-5">
              <p className="text-sm text-muted">Author demo / gallery</p>
              <p className="mt-2 font-medium">Not verified yet</p>
            </div>
          )}
          {enrichment?.documentation ? (
            <a
              href={enrichment.documentation}
              {...ext}
              className="rounded-2xl border border-line bg-surface p-5 hover:border-muted sm:col-span-2"
            >
              <p className="text-sm text-muted">Documentation</p>
              <p className="mt-2 break-all font-medium text-accent">{enrichment.documentation} ↗</p>
            </a>
          ) : null}
        </section>

        {enrichment ? (
          <section className="mt-12">
            <h2 className="text-2xl font-semibold">Verification</h2>
            <ul className="mt-4 flex flex-wrap gap-3">
              <li>
                <SourceBadge status={verificationToStatus(enrichment.verification.themeforest, "tf")} />
              </li>
              <li>
                <SourceBadge status={verificationToStatus(enrichment.verification.live_demo, "demo")} />
              </li>
              <li>
                <SourceBadge status={verificationToStatus(enrichment.verification.official_site, "official")} />
              </li>
            </ul>
            {enrichment.notes ? <p className="mt-4 text-sm leading-relaxed text-muted">{enrichment.notes}</p> : null}
          </section>
        ) : (
          <section className="mt-12 rounded-2xl border border-line bg-surface p-6">
            <h2 className="text-xl font-semibold">Discovery status</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              This pick is in the ThemeForest catalogue. Official author website and selected inner demo pages have not
              been verified yet — only the ThemeForest product and preview URLs are confirmed.
            </p>
            <div className="mt-4">
              <SourceBadge status="verified-themeforest-product" />
            </div>
          </section>
        )}

        {enrichment?.technologies?.length ? (
          <section className="mt-12">
            <h2 className="text-2xl font-semibold">Technology stack</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {enrichment.technologies.map((t) => (
                <li key={t} className="rounded-full border border-line px-3 py-1 text-sm text-muted">
                  {t}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {enrichment?.features?.length ? (
          <section className="mt-12">
            <h2 className="text-2xl font-semibold">Features</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {enrichment.features.map((f) => (
                <li key={f} className="rounded-xl border border-line bg-surface px-4 py-3 text-sm">
                  {f}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section className="mt-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-2xl font-semibold">Selected demo pages</h2>
            <Link href="/pages/" className="text-sm font-medium text-accent">
              Browse all matched pages
            </Link>
          </div>
          {demoPages.length === 0 ? (
            <p className="mt-4 text-sm text-muted">
              No individual demo pages have been selected for this template yet.
            </p>
          ) : (
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {demoPages.map((page) => (
                <DemoPageCard key={page.id} page={page} />
              ))}
            </div>
          )}
        </section>

        <div className="mt-12 flex flex-wrap gap-3 border-t border-line pt-8">
          <Link href="/#library-heading" className="rounded-full border border-line px-6 py-3 text-sm font-semibold">
            Back to library
          </Link>
          <Link href="/pages/" className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-ink">
            Content-matched pages
          </Link>
        </div>
      </main>
    </div>
  );
}
