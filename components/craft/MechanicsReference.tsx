"use client";

import { useI18n } from "@/lib/i18n/context";
import { ALLOY_VARIANTS, ALLOY_ACQUISITION_NOTE, FLUX_VARIANTS, FLUX_ACQUISITION_NOTE } from "@/lib/craft/data/alloys";
import ConfidenceBadge from "./ConfidenceBadge";
import ElementIcon from "./ElementIcon";
import TagIcons from "./TagIcons";
import { guessElementTag } from "./fluxTag";

export default function MechanicsReference() {
  const { t, locale } = useI18n();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-[var(--font-display)] text-2xl mb-1" style={{ color: "var(--text)" }}>
          {t.craft.referenceTitle}
        </h2>
        <p className="text-sm" style={{ color: "var(--text-muted)" }}>
          {t.craft.referenceIntro}
        </p>
      </div>

      <section className="space-y-3">
        <h3 className="text-sm font-semibold uppercase tracking-wide" style={{ color: "var(--bronze-bright)" }}>
          {t.craft.alloysTitle}
        </h3>
        <div className="grid gap-3 sm:grid-cols-2">
          {ALLOY_VARIANTS.map((alloy) => (
            <div key={alloy.id} className="panel-cut-sm p-4 space-y-2" style={{ background: "var(--bg-panel)" }}>
              <div className="flex items-start justify-between gap-2">
                <h4 className="flex items-center gap-2 text-base font-medium" style={{ color: "var(--text)" }}>
                  <TagIcons tags={alloy.tags ?? []} size={17} />
                  {locale === "fr" ? alloy.nameFr : alloy.nameEn}
                </h4>
                <ConfidenceBadge confidence={alloy.confidence} note={alloy.note} />
              </div>
              <div className="text-xs uppercase tracking-wide" style={{ color: "var(--text-muted)" }}>
                {t.craft.slot}: {alloy.slot}
              </div>
              <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                {locale === "fr" ? alloy.effectFr : alloy.effectEn}
              </p>
              {alloy.note && (
                <p className="text-xs italic" style={{ color: "var(--text-muted)" }}>
                  {alloy.note}
                </p>
              )}
            </div>
          ))}
        </div>
        <p className="text-xs" style={{ color: "var(--text-muted)" }}>
          {t.craft.acquisition}: {locale === "fr" ? ALLOY_ACQUISITION_NOTE.fr : ALLOY_ACQUISITION_NOTE.en}
        </p>
      </section>

      <section className="space-y-3">
        <h3 className="text-sm font-semibold uppercase tracking-wide" style={{ color: "var(--bronze-bright)" }}>
          {t.craft.fluxesTitle}
        </h3>
        <div className="grid gap-3 sm:grid-cols-2">
          {FLUX_VARIANTS.map((flux) => {
            const fromTag = guessElementTag(flux.fromTagsEn);
            return (
              <div key={flux.id} className="panel-cut-sm p-4 space-y-2" style={{ background: "var(--bg-panel)" }}>
                <div className="flex items-start justify-between gap-2">
                  <h4 className="text-base font-medium" style={{ color: "var(--text)" }}>
                    {locale === "fr" ? flux.nameFr : flux.nameEn}
                  </h4>
                  <ConfidenceBadge confidence={flux.confidence} note={flux.note} />
                </div>
                <p className="flex flex-wrap items-center gap-1.5 text-sm" style={{ color: "var(--text-muted)" }}>
                  {t.craft.convertsFrom}
                  {fromTag && <ElementIcon tag={fromTag} size={16} />}
                  <span style={{ color: "var(--text)" }}>{locale === "fr" ? flux.fromTagsFr : flux.fromTagsEn}</span>
                  {t.craft.convertsTo}
                  <ElementIcon tag={flux.toTag} size={16} />
                  <span style={{ color: "var(--chaos-bright)" }}>{locale === "fr" ? flux.toTagFr : flux.toTagEn}</span>
                </p>
              </div>
            );
          })}
        </div>
        <p className="text-xs" style={{ color: "var(--text-muted)" }}>
          {t.craft.acquisition}: {locale === "fr" ? FLUX_ACQUISITION_NOTE.fr : FLUX_ACQUISITION_NOTE.en}
        </p>
      </section>
    </div>
  );
}
