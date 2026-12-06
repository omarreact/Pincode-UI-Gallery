"use client";

import { useState } from "react";

export function Preview({ slug, name }: { slug: string; name: string }) {
  const [mode, setMode] = useState<"desktop" | "mobile">("desktop");
  const src = `/d/${slug}/`;
  const btn = (m: "desktop" | "mobile", label: string) => (
    <button
      type="button"
      aria-pressed={mode === m}
      onClick={() => setMode(m)}
      className={`rounded-full border px-4 py-2 text-sm font-medium ${
        mode === m ? "border-accent bg-accent text-accent-ink" : "border-line hover:border-muted"
      }`}
    >
      {label}
    </button>
  );
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex flex-wrap items-center gap-3 border-b border-line px-5 py-3">
        {btn("desktop", "Desktop")}
        {btn("mobile", "Mobile")}
        <a href={src} target="_blank" rel="noopener noreferrer" className="ml-auto text-sm font-medium text-accent">
          Open website <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className="flex min-h-0 flex-1 justify-center bg-surface-2 p-0 sm:p-4">
        <iframe
          title={`${name} — ${mode} preview`}
          src={src}
          className={`h-full w-full border-0 bg-white sm:rounded-lg ${mode === "mobile" ? "max-w-[390px]" : ""}`}
          style={{ minHeight: "70vh" }}
        />
      </div>
    </div>
  );
}
