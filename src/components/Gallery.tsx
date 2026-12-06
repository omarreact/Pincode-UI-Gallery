"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Design } from "@/data/designs";
import { hueFor, type Pick } from "@/lib/picks";

type Filter = "all" | "original" | "reference" | "themeforest";

interface Item {
  id: string;
  family: Exclude<Filter, "all">;
  search: string;
  node: React.ReactNode;
}

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

function DesignCard({ d, index }: { d: Design; index: number }) {
  return (
    <article
      data-testid="design-card"
      data-family={d.family}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface"
    >
      <div className="flex items-center justify-between px-5 py-3 text-xs text-muted">
        <span>/{String(index + 1).padStart(2, "0")}</span>
        <span>{d.family === "original" ? "Original direction" : "Reference edition"}</span>
      </div>
      <Link
        href={`/designs/${d.slug}/`}
        aria-label={`Preview ${d.name}`}
        className="relative block h-44 overflow-hidden border-y border-line"
        style={{
          background: `radial-gradient(120% 90% at 80% 0%, ${d.accent}55, transparent 60%), linear-gradient(160deg, #0b1424, #0e1a2e)`,
        }}
      >
        <span className="absolute left-5 top-5 text-lg font-semibold tracking-tight">{d.name}</span>
        <span className="absolute bottom-5 left-5 rounded-full px-3 py-1 text-xs font-medium text-black" style={{ background: d.accent }}>
          Live preview
        </span>
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-lg font-semibold">{d.name}</h3>
          <span className="text-xs text-muted">{d.tone}</span>
        </div>
        <p className="text-sm leading-relaxed text-muted">{d.description}</p>
        <ul className="mt-auto flex flex-wrap gap-2 pt-2">
          {d.tags.map((t) => (
            <li key={t} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
              {t}
            </li>
          ))}
        </ul>
      </div>
      <div className="grid grid-cols-2 border-t border-line text-sm font-medium">
        <Link href={`/designs/${d.slug}/`} className="px-5 py-3.5 text-accent hover:bg-surface-2">
          Preview design
        </Link>
        <a href={`/d/${d.slug}/`} {...ext} className="border-l border-line px-5 py-3.5 hover:bg-surface-2">
          Open website <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}

function PickCard({ p, index }: { p: Pick; index: number }) {
  const hue = hueFor(p.category);
  const note = p.note || `${p.category} home page layout by ${p.author}.`;
  const status = p.status === "converted" ? "Converted" : "Awaiting source";
  return (
    <article
      data-testid="pick-card"
      data-family="themeforest"
      className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface"
    >
      <div className="flex items-center justify-between px-5 py-3 text-xs text-muted">
        <span>/{String(index + 12).padStart(3, "0")}</span>
        <span>ThemeForest pick</span>
      </div>
      <div
        aria-hidden="true"
        className="relative h-28 border-y border-line"
        style={{
          background: `radial-gradient(110% 120% at 85% 0%, hsl(${hue} 70% 50% / 0.35), transparent 60%), linear-gradient(160deg, #0b1424, #0e1a2e)`,
        }}
      >
        <span className="absolute left-5 top-4 text-base font-semibold">{p.name}</span>
        <span className="absolute bottom-4 left-5 text-xs text-muted">{p.category}</span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-lg font-semibold">{p.name}</h3>
          <span className="text-xs text-muted">{p.format}</span>
        </div>
        <p className="text-sm leading-relaxed text-muted">{note}</p>
        <ul className="mt-auto flex flex-wrap gap-2 pt-2">
          {[p.category, p.author, status].map((t) => (
            <li key={t} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
              {t}
            </li>
          ))}
        </ul>
      </div>
      <div className={`grid border-t border-line text-sm font-medium ${p.author_demo ? "grid-cols-3" : "grid-cols-2"}`}>
        <a href={p.demo} {...ext} className="px-4 py-3.5 text-accent hover:bg-surface-2">
          Live demo <span aria-hidden="true">↗</span>
        </a>
        {p.author_demo ? (
          <a href={p.author_demo} {...ext} className="border-l border-line px-4 py-3.5 hover:bg-surface-2">
            Author demo <span aria-hidden="true">↗</span>
          </a>
        ) : null}
        <a href={p.url} {...ext} className="border-l border-line px-4 py-3.5 hover:bg-surface-2">
          ThemeForest <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}

export function Gallery({ designs, picks }: { designs: Design[]; picks: Pick[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");

  const items = useMemo<Item[]>(
    () => [
      ...designs.map((d, i) => ({
        id: `d-${d.slug}`,
        family: d.family,
        search: [d.name, d.tone, d.description, ...d.tags, d.family].join(" ").toLowerCase(),
        node: <DesignCard d={d} index={i} />,
      })),
      ...picks.map((p, i) => ({
        id: `p-${p.slug}`,
        family: "themeforest" as const,
        search: [p.name, p.category, p.format, p.author, p.note, p.status].join(" ").toLowerCase(),
        node: <PickCard p={p} index={i + designs.length} />,
      })),
    ],
    [designs, picks],
  );

  const count = (f: Filter) => (f === "all" ? items.length : items.filter((i) => i.family === f).length);
  const q = query.trim().toLowerCase();
  const visible = items.filter((i) => (filter === "all" || i.family === filter) && (!q || i.search.includes(q)));

  const tabs: { key: Filter; label: string }[] = [
    { key: "all", label: "All designs" },
    { key: "original", label: "Original concepts" },
    { key: "reference", label: "Reference editions" },
    { key: "themeforest", label: "ThemeForest picks" },
  ];

  return (
    <section aria-labelledby="library-heading" className="mx-auto w-full max-w-7xl px-5 pb-24 sm:px-8">
      <h2 id="library-heading" className="sr-only">
        Design library
      </h2>
      <div className="sticky top-0 z-20 -mx-5 border-b border-line bg-bg/90 px-5 py-4 backdrop-blur sm:-mx-8 sm:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div role="group" aria-label="Design collection filters" className="flex flex-wrap gap-2">
            {tabs.map((t) => (
              <button
                key={t.key}
                type="button"
                data-filter={t.key}
                aria-pressed={filter === t.key}
                onClick={() => setFilter(t.key)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  filter === t.key
                    ? "border-accent bg-accent text-accent-ink"
                    : "border-line text-ink hover:border-muted"
                }`}
              >
                {t.label} <span className="ml-1 opacity-70">{count(t.key)}</span>
              </button>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <label className="relative block w-full lg:w-80">
              <span className="sr-only">Search designs</span>
              <input
                id="design-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search name, category, author, tag"
                className="w-full rounded-full border border-line bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-muted"
              />
            </label>
            <p id="result-count" role="status" aria-live="polite" className="whitespace-nowrap text-sm text-muted">
              {visible.length} of {items.length} designs
            </p>
          </div>
        </div>
      </div>

      {visible.length === 0 ? (
        <div data-testid="empty-state" className="py-24 text-center">
          <p className="text-lg font-semibold">No designs match “{query}”.</p>
          <p className="mt-2 text-sm text-muted">Try a category, a format such as Tailwind, or an author name.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setFilter("all");
            }}
            className="mt-6 rounded-full border border-line px-5 py-2.5 text-sm font-medium hover:border-muted"
          >
            Reset search
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" id="design-grid">
          {visible.map((i) => (
            <div key={i.id} className="contents">
              {i.node}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
