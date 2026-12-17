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
  const dotColor = isLive ? "bg-emerald-500" : error ? "bg-[var(--red-bright)]" : "bg-[var(--gold)]";
  const label = error ? t.status.error : isLive ? t.status.live : t.status.stale;

  return (
    <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
      <span className={`inline-block h-2 w-2 rounded-full ${dotColor}`} />
      <span>{label}</span>
      {lastSyncedAt && (
        <span>
          · {t.home.lastUpdate}:{" "}
          {new Date(lastSyncedAt).toLocaleString(locale === "fr" ? "fr-FR" : "en-US")}
        </span>
      )}
      {error && <span className="text-[var(--red-bright)]">· {error}</span>}
    </div>
  );
}
