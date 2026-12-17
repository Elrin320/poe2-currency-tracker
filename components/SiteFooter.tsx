"use client";

import { useI18n } from "@/lib/i18n/context";

export default function SiteFooter() {
  const { t } = useI18n();
  return (
    <footer className="border-t border-[var(--border)] py-6 mt-12 text-center">
      <svg width="13" height="13" viewBox="0 0 13 13" className="mx-auto mb-3" aria-hidden="true">
        <path d="M6.5 0 L8 5 L13 6.5 L8 8 L6.5 13 L5 8 L0 6.5 L5 5 Z" fill="var(--bronze-dim)" />
      </svg>
      <div className="mx-auto max-w-6xl px-4 text-xs text-[var(--text-muted)]">
        <p>{t.footer.disclaimer}</p>
      </div>
    </footer>
  );
}
