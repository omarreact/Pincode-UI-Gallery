import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SourceBadge } from "@/components/SourceBadge";
import { demoPages, getDemoPage, getEnrichedPick, sourceStatusLabel } from "@/lib/discovery";

export const dynamicParams = false;

export function generateStaticParams() {
  return demoPages.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const page = getDemoPage(id);
  return page
    ? { title: `${page.title} — design reference`, description: page.why_selected }
    : {};
}

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export default async function DemoPageDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const page = getDemoPage(id);
  if (!page) notFound();
  const pick = page.pick_slug ? getEnrichedPick(page.pick_slug) : undefined;
  const external = page.url.startsWith("http");

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-4xl flex-col px-5 py-10 sm:px-8">
      <header className="border-b border-line pb-8">
        <p className="text-sm text-muted">
          <Link href="/" className="hover:text-ink">
            Gallery
          </Link>{" "}
          /{" "}
          <Link href="/pages/" className="hover:text-ink">
            Demo pages
          </Link>{" "}
          / {page.title}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{page.title}</h1>
          <SourceBadge status={page.source_status} />
        </div>
        <p className="mt-4 text-lg leading-relaxed text-muted">{page.why_selected}</p>
      </header>

      <main id="main" className="flex flex-1 flex-col gap-10 py-10">
        <dl className="grid gap-6 sm:grid-cols-2">
          <div>
            <dt className="text-sm text-muted">Page type</dt>
            <dd className="mt-1 font-medium">{page.page_type}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Source status</dt>
            <dd className="mt-1 font-medium">{sourceStatusLabel(page.source_status)}</dd>
          </div>
          {pick ? (
            <div>
              <dt className="text-sm text-muted">Template</dt>
              <dd className="mt-1 font-medium">
                <Link href={`/picks/${pick.slug}/`} className="text-accent hover:underline">
                  {pick.name}
                </Link>
              </dd>
            </div>
          ) : page.design_slug ? (
            <div>
              <dt className="text-sm text-muted">Gallery design</dt>
              <dd className="mt-1 font-medium">
                <Link href={`/designs/${page.design_slug}/`} className="text-accent hover:underline">
                  {page.design_slug}
                </Link>
              </dd>
            </div>
          ) : null}
          <div>
            <dt className="text-sm text-muted">Live page</dt>
            <dd className="mt-1 break-all font-medium">
              <a href={page.url} {...(external ? ext : {})} className="text-accent hover:underline">
                {page.url}
              </a>
            </dd>
          </div>
        </dl>

        <section>
          <h2 className="text-xl font-semibold">Matched content topics</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {page.match_topics.map((t) => (
              <li key={t} className="rounded-full border border-line px-3 py-1 text-sm text-muted">
                {t}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold">Design categories</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {page.design_categories.map((t) => (
              <li key={t} className="rounded-full border border-line px-3 py-1 text-sm text-muted">
                {t}
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="text-xl font-semibold">Source inspection</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">{page.stack_notes}</p>
          <p className="mt-4 break-all text-sm">
            <span className="text-muted">View Source reference: </span>
            <code className="text-ink">{page.view_source}</code>
          </p>
          <p className="mt-3 text-sm text-muted">
            Browser view-source is an inspection reference, not a redistributable source package. Recreate structure
            under licence; do not copy proprietary assets without permission.
          </p>
        </section>

        <div className="flex flex-wrap gap-3">
          <a
            href={page.url}
            {...(external ? ext : {})}
            className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-ink"
          >
            Open live page <span aria-hidden="true">↗</span>
          </a>
          {pick ? (
            <Link href={`/picks/${pick.slug}/`} className="rounded-full border border-line px-6 py-3 text-sm font-semibold">
              Template dossier
            </Link>
          ) : null}
          <Link href="/pages/" className="rounded-full border border-line px-6 py-3 text-sm font-semibold">
            All matched pages
          </Link>
        </div>
      </main>
    </div>
  );
}
