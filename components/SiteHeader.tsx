"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useI18n } from "@/lib/i18n/context";

function NavLink({ href, label, active }: { href: string; label: string; active: boolean }) {
  return (
    <Link
      href={href}
      className={`relative py-1 font-display text-[11.5px] font-semibold uppercase tracking-[0.14em] border-b transition-colors ${
        active
          ? "text-[var(--bronze-bright)] border-b-[var(--bronze-dim)]"
          : "text-[var(--text)]/85 border-b-transparent hover:text-[var(--bronze-bright)]"
      }`}
    >
      {label}
    </Link>
  );
}

export default function SiteHeader() {
  const { t, locale, setLocale } = useI18n();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/exchange", label: t.nav.exchange },
    { href: "/database", label: t.nav.database },
    { href: "/craft", label: t.nav.craft },
  ];

  return (
    <header
      className="sticky top-0 z-50 border-y border-[var(--bronze-dim)] relative"
      style={{
        background: "linear-gradient(180deg, #241b11, #1b140d 70%, #140e08)",
        boxShadow:
          "0 1px 0 rgba(240,207,138,0.18) inset, 0 -1px 0 rgba(240,207,138,0.12) inset, 0 8px 24px rgba(0,0,0,0.45)",
      }}
    >
      <div
        className="pointer-events-none absolute left-0 right-0 top-[3px] h-px"
        style={{
          background: "repeating-linear-gradient(90deg, rgba(201,163,90,0.35) 0 4px, transparent 4px 10px)",
        }}
      />
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5 group">
          <svg width="30" height="30" viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <circle cx="20" cy="20" r="18" stroke="#c9a35a" strokeWidth="1.2" />
            <path d="M20 7 L20 33 M10 12 L30 28 M30 12 L10 28" stroke="#f0cf8a" strokeWidth="1.4" strokeLinecap="round" />
            <circle cx="20" cy="20" r="3.4" fill="#7a1f1f" stroke="#f0cf8a" strokeWidth="1" />
          </svg>
          <span className="font-display text-sm font-semibold tracking-[0.1em] uppercase text-[var(--bronze-bright)]">
            {t.siteName}
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {links.map((l, i) => (
            <span key={l.href} className="flex items-center gap-6">
              {i > 0 && <span className="text-[var(--bronze-dim)] text-[10px]">◆</span>}
              <NavLink href={l.href} label={l.label} active={pathname === l.href} />
            </span>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="flex border border-[var(--border)] overflow-hidden text-xs font-medium">
            <button
              onClick={() => setLocale("fr")}
              className={`px-3 py-1.5 transition-colors ${
                locale === "fr"
                  ? "bg-[var(--bronze)] text-[#14110a]"
                  : "text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              FR
            </button>
            <button
              onClick={() => setLocale("en")}
              className={`px-3 py-1.5 transition-colors border-l border-[var(--border)] ${
                locale === "en"
                  ? "bg-[var(--bronze)] text-[#14110a]"
                  : "text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              EN
            </button>
          </div>
          <button
            className="md:hidden border border-[var(--border)] p-2 text-[var(--text-muted)]"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M1 4h14M1 8h14M1 12h14" />
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav className="md:hidden border-t border-[var(--border)] px-4 py-3 flex flex-col gap-3 text-sm">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={pathname === l.href ? "text-[var(--bronze-bright)]" : "text-[var(--text-muted)]"}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
