"use client";

import { useMemo, useState } from "react";
import { DemoPageCard } from "@/components/DemoPageCard";
import { MATCH_TOPICS, type DemoPage } from "@/lib/discovery";

export function PagesBrowser({ pages }: { pages: DemoPage[] }) {
  const [topic, setTopic] = useState<string>("all");
  const [pageType, setPageType] = useState<string>("all");
  const [category, setCategory] = useState<string>("all");
  const [source, setSource] = useState<string>("all");
  const [query, setQuery] = useState("");

  const pageTypes = useMemo(
    () => ["all", ...Array.from(new Set(pages.map((p) => p.page_type))).sort()],
    [pages],
  );
  const categories = useMemo(
    () => ["all", ...Array.from(new Set(pages.flatMap((p) => p.design_categories))).sort()],
    [pages],
  );
  const sources = useMemo(
    () => ["all", ...Array.from(new Set(pages.map((p) => p.source_status))).sort()],
    [pages],
  );

  const q = query.trim().toLowerCase();
  const visible = pages.filter((p) => {
    if (topic !== "all" && !p.match_topics.includes(topic)) return false;
    if (pageType !== "all" && p.page_type !== pageType) return false;
    if (category !== "all" && !p.design_categories.includes(category)) return false;
    if (source !== "all" && p.source_status !== source) return false;
    if (!q) return true;
    const hay = [
      p.title,
      p.page_type,
      p.why_selected,
      p.pick_slug,
      p.design_slug,
      p.source_status,
      ...p.match_topics,
      ...p.design_categories,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });

  const selectClass = "rounded-full border border-line bg-surface px-4 py-2 text-sm text-ink";

  return (
    <section aria-labelledby="pages-heading" className="mx-auto w-full max-w-7xl px-5 pb-24 sm:px-8">
      <div className="sticky top-0 z-20 -mx-5 border-b border-line bg-bg/90 px-5 py-4 backdrop-blur sm:-mx-8 sm:px-8">
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Content match topics">
            <button
              type="button"
              aria-pressed={topic === "all"}
              onClick={() => setTopic("all")}
              className={`rounded-full border px-4 py-2 text-sm font-medium ${
                topic === "all" ? "border-accent bg-accent text-accent-ink" : "border-line hover:border-muted"
              }`}
            >
              All topics
            </button>
            {MATCH_TOPICS.map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={topic === t}
                onClick={() => setTopic(t)}
                className={`rounded-full border px-4 py-2 text-sm font-medium ${
                  topic === t ? "border-accent bg-accent text-accent-ink" : "border-line hover:border-muted"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="flex flex-col gap-4 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between">
            <label className="relative block w-full lg:w-80">
              <span className="sr-only">Search demo pages</span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search page, topic, category, source"
                className="w-full rounded-full border border-line bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-muted"
              />
            </label>
            <label className="flex items-center gap-2 text-sm text-muted">
              Page type
              <select value={pageType} onChange={(e) => setPageType(e.target.value)} className={selectClass}>
                {pageTypes.map((t) => (
                  <option key={t} value={t}>
                    {t === "all" ? "All types" : t}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex items-center gap-2 text-sm text-muted">
              Industry
              <select value={category} onChange={(e) => setCategory(e.target.value)} className={selectClass}>
                {categories.map((t) => (
                  <option key={t} value={t}>
                    {t === "all" ? "All industries" : t}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex items-center gap-2 text-sm text-muted">
              Source
              <select value={source} onChange={(e) => setSource(e.target.value)} className={selectClass}>
                {sources.map((t) => (
                  <option key={t} value={t}>
                    {t === "all" ? "Any verification" : t}
                  </option>
                ))}
              </select>
            </label>
            <p role="status" aria-live="polite" className="text-sm text-muted">
              {visible.length} of {pages.length} pages
            </p>
          </div>
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="py-24 text-center">
          <p className="text-lg font-semibold">No demo pages match.</p>
          <button
            type="button"
            className="mt-6 rounded-full border border-line px-5 py-2.5 text-sm font-medium"
            onClick={() => {
              setTopic("all");
              setPageType("all");
              setCategory("all");
              setSource("all");
              setQuery("");
            }}
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <DemoPageCard key={p.id} page={p} />
          ))}
        </div>
      )}
    </section>
  );
}
