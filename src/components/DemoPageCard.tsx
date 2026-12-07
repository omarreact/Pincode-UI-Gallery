import Link from "next/link";
import { SourceBadge } from "@/components/SourceBadge";
import type { DemoPage } from "@/lib/discovery";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export function DemoPageCard({ page }: { page: DemoPage }) {
  const external = page.url.startsWith("http");
  return (
    <article
      data-testid="demo-page-card"
      className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface"
    >
      <div className="flex items-center justify-between gap-3 px-5 py-3 text-xs text-muted">
        <span>{page.page_type}</span>
        <SourceBadge status={page.source_status} />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="text-lg font-semibold">{page.title}</h3>
        <p className="text-sm leading-relaxed text-muted">{page.why_selected}</p>
        <ul className="mt-auto flex flex-wrap gap-2 pt-2">
          {page.match_topics.slice(0, 4).map((t) => (
            <li key={t} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
              {t}
            </li>
          ))}
        </ul>
      </div>
      <div className="grid grid-cols-2 border-t border-line text-sm font-medium">
        <Link href={`/pages/${page.id}/`} className="px-5 py-3.5 text-accent hover:bg-surface-2">
          Open reference
        </Link>
        {external ? (
          <a href={page.url} {...ext} className="border-l border-line px-5 py-3.5 hover:bg-surface-2">
            Live page <span aria-hidden="true">↗</span>
          </a>
        ) : (
          <a href={page.url} {...ext} className="border-l border-line px-5 py-3.5 hover:bg-surface-2">
            Open locally <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </article>
  );
}
