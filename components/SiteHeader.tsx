"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useI18n } from "@/lib/i18n/context";

function NavLink({ href, label, active }: { href: string; label: string; active: boolean }) {
  return (
    <Link
      href={href}
      className={`relative py-1 text-sm transition-colors ${
        active ? "text-[var(--bronze-bright)]" : "text-[var(--text-muted)] hover:text-[var(--text)]"
      }`}
    >
      {label}
      <span
        className={`absolute -bottom-[2px] left-0 h-[2px] bg-[var(--bronze)] transition-all ${
          active ? "w-full" : "w-0"
        }`}
      />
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
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span
            className="inline-block h-7 w-7 bg-[var(--bg-panel-raised)] border border-[var(--border-bright)]"
            style={{
              clipPath: "polygon(0 0, 75% 0, 100% 25%, 100% 100%, 25% 100%, 0 75%)",
              background: "linear-gradient(135deg, var(--bronze), var(--oxide))",
            }}
          />
          <span className="font-display text-base tracking-wide text-[var(--text)]">
            {t.siteName}
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <NavLink key={l.href} href={l.href} label={l.label} active={pathname === l.href} />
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
