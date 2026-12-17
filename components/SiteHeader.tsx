"use client";

import Link from "next/link";
import { useState } from "react";
import { useI18n } from "@/lib/i18n/context";

export default function SiteHeader() {
  const { t, locale, setLocale } = useI18n();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="inline-block h-8 w-8 rounded-sm bg-gradient-to-br from-[var(--gold)] to-[var(--red-dark)] shadow-[0_0_12px_rgba(201,162,39,0.35)] group-hover:shadow-[0_0_20px_rgba(201,162,39,0.55)] transition-shadow" />
          <span className="font-display text-lg tracking-wide text-[var(--gold-bright)]">
            {t.siteName}
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link href="/" className="text-[var(--text-muted)] hover:text-[var(--gold-bright)] transition-colors">
            {t.nav.home}
          </Link>
          <Link href="/exchange" className="text-[var(--text-muted)] hover:text-[var(--gold-bright)] transition-colors">
            {t.nav.exchange}
          </Link>
          <Link href="/database" className="text-[var(--text-muted)] hover:text-[var(--gold-bright)] transition-colors">
            {t.nav.database}
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <div className="flex rounded-full border border-[var(--border)] overflow-hidden text-xs font-medium">
            <button
              onClick={() => setLocale("fr")}
              className={`px-3 py-1.5 transition-colors ${
                locale === "fr" ? "bg-[var(--gold)] text-black" : "text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              FR
            </button>
            <button
              onClick={() => setLocale("en")}
              className={`px-3 py-1.5 transition-colors ${
                locale === "en" ? "bg-[var(--gold)] text-black" : "text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              EN
            </button>
          </div>
          <button
            className="md:hidden rounded border border-[var(--border)] p-2 text-[var(--text-muted)]"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            ☰
          </button>
        </div>
      </div>

      {open && (
        <nav className="md:hidden border-t border-[var(--border)] px-4 py-3 flex flex-col gap-3 text-sm">
          <Link href="/" onClick={() => setOpen(false)} className="text-[var(--text-muted)]">
            {t.nav.home}
          </Link>
          <Link href="/exchange" onClick={() => setOpen(false)} className="text-[var(--text-muted)]">
            {t.nav.exchange}
          </Link>
          <Link href="/database" onClick={() => setOpen(false)} className="text-[var(--text-muted)]">
            {t.nav.database}
          </Link>
        </nav>
      )}
    </header>
  );
}
