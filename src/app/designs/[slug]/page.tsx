import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Preview } from "@/components/Preview";
import { designs } from "@/data/designs";

export const dynamicParams = false;

export function generateStaticParams() {
  return designs.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const d = designs.find((x) => x.slug === slug);
  return d ? { title: `${d.name} — Pincode UI Gallery`, description: d.description } : {};
}

export default async function DesignPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = designs.find((x) => x.slug === slug);
  if (!d) notFound();
  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex flex-wrap items-center gap-4 border-b border-line px-5 py-4">
        <Link href="/" className="text-sm font-medium text-muted hover:text-ink">
          <span aria-hidden="true">←</span> All designs
        </Link>
        <h1 className="text-lg font-semibold">{d.name}</h1>
        <span className="text-sm text-muted">{d.tone}</span>
      </header>
      <main id="main" className="flex min-h-0 flex-1 flex-col">
        <Preview slug={d.slug} name={d.name} />
      </main>
    </div>
  );
}
