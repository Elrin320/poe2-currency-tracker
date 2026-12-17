"use client";

import { useI18n } from "@/lib/i18n/context";

export default function SiteFooter() {
  const { t } = useI18n();
  return (
    <footer className="border-t border-[var(--border)] py-6 mt-12">
      <div className="mx-auto max-w-6xl px-4 text-xs text-[var(--text-muted)] text-center">
        {t.footer.disclaimer}
      </div>
    </footer>
  );
}
