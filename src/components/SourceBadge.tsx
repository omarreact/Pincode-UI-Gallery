import { sourceStatusLabel, type SourceStatus } from "@/lib/discovery";

export function SourceBadge({ status }: { status: SourceStatus }) {
  const tone =
    status === "verified-official-source" || status === "public-source-available"
      ? "border-accent/40 text-accent"
      : status === "unverified" || status === "source-not-available"
        ? "border-line text-muted"
        : "border-line text-ink";
  return (
    <span className={`rounded-full border px-3 py-1 text-xs font-medium ${tone}`}>{sourceStatusLabel(status)}</span>
  );
}
