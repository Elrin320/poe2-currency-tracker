"use client";

import { useI18n } from "@/lib/i18n/context";

export default function StatusBadge({
  source,
  lastSyncedAt,
  error,
}: {
  source: "poe.ninja (live)" | "cache (stale)";
  lastSyncedAt: string | null;
  error: string | null;
}) {
  const { t, locale } = useI18n();
  const isLive = source === "poe.ninja (live)" && !error;
  const dotColor = isLive ? "bg-[var(--chaos-bright)]" : error ? "bg-[var(--oxide-bright)]" : "bg-[var(--bronze)]";
  const label = error ? t.status.error : isLive ? t.status.live : t.status.stale;

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--text-muted)]">
      <span className="flex items-center gap-1.5">
        <span className={`inline-block h-1.5 w-1.5 rounded-full ${dotColor}`} />
        {label}
      </span>
      {lastSyncedAt && (
        <span className="border-l border-[var(--border)] pl-4">
          {t.home.lastUpdate}{" "}
          <span className="text-[var(--text)]">
            {new Date(lastSyncedAt).toLocaleString(locale === "fr" ? "fr-FR" : "en-US")}
          </span>
        </span>
      )}
      {error && (
        <span className="border-l border-[var(--border)] pl-4 text-[var(--oxide-bright)]">{error}</span>
      )}
    </div>
  );
}
