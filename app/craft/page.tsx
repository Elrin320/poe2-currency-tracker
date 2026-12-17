"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n/context";
import MechanicsReference from "@/components/craft/MechanicsReference";
import { ParchmentNote, OrnateCorners } from "@/components/ornament/Ornament";

export default function CraftLandingPage() {
  const { t } = useI18n();

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-10">
      <div>
        <h1 className="font-display text-3xl sm:text-4xl uppercase tracking-wide mb-3" style={{ color: "var(--bronze-bright)" }}>
          {t.craft.title}
        </h1>
        <p className="font-body text-base sm:text-lg max-w-2xl" style={{ color: "var(--text-muted)" }}>
          {t.craft.subtitle}
        </p>
      </div>

      <ParchmentNote label={t.craft.versionNoteLabel}>{t.craft.versionNote}</ParchmentNote>

      <div className="grid gap-4 sm:grid-cols-2">
        <Link
          href="/craft/planner"
          className="panel-cut p-6 relative block transition-colors hover:border-[var(--border-bright)]"
          style={{ background: "var(--bg-panel)", border: "1px solid var(--border)" }}
        >
          <OrnateCorners size={22} inset={8} />
          <h2 className="font-display text-xl uppercase tracking-wide mb-2" style={{ color: "var(--bronze-bright)" }}>
            {t.craft.plannerTitle}
          </h2>
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>
            {t.craft.plannerIntro}
          </p>
          <div className="mt-4 text-sm font-medium" style={{ color: "var(--bronze-bright)" }}>
            {t.craft.ctaPlanner} →
          </div>
        </Link>

        <Link
          href="/craft/guides"
          className="panel-cut p-6 relative block transition-colors hover:border-[var(--border-bright)]"
          style={{ background: "var(--bg-panel)", border: "1px solid var(--border)" }}
        >
          <OrnateCorners size={22} inset={8} />
          <h2 className="font-display text-xl uppercase tracking-wide mb-2" style={{ color: "var(--bronze-bright)" }}>
            {t.craft.guidesTitle}
          </h2>
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>
            {t.craft.guidesIntro}
          </p>
          <div className="mt-4 text-sm font-medium" style={{ color: "var(--bronze-bright)" }}>
            {t.craft.ctaGuides} →
          </div>
        </Link>
      </div>

      <MechanicsReference />
    </div>
  );
}
