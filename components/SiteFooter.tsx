"use client";

import { useI18n } from "@/lib/i18n/context";

export default function SiteFooter() {
  const { t } = useI18n();
  return (
    <footer className="border-t border-[var(--border)] py-6 mt-12">
      <div className="mx-auto max-w-6xl px-4 flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-xs text-[var(--text-muted)]">
        <span
          className="inline-block h-1.5 w-1.5 shrink-0"
          style={{ background: "var(--bronze)" }}
        />
        <p className="text-center sm:text-left">{t.footer.disclaimer}</p>
      </div>
    </footer>
  );
}
