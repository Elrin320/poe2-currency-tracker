"use client";

import { useI18n } from "@/lib/i18n/context";
import ConfidenceBadge from "./ConfidenceBadge";
import ElementIcon from "./ElementIcon";
import TagIcons from "./TagIcons";
import { guessElementTag } from "./fluxTag";
import type { AlloyVariant, FluxVariant } from "@/lib/craft/types";

export default function MechanicsSuggestions({ alloys, fluxes }: { alloys: AlloyVariant[]; fluxes: FluxVariant[] }) {
  const { t, locale } = useI18n();

  if (alloys.length === 0 && fluxes.length === 0) return null;

  return (
    <div className="panel-cut-sm p-4 space-y-3" style={{ background: "var(--bg-panel)", borderLeft: "3px solid var(--bronze-bright)" }}>
      <div>
        <h3 className="text-sm font-semibold" style={{ color: "var(--text)" }}>
          {t.craft.suggestionsTitle}
        </h3>
        <p className="text-xs" style={{ color: "var(--text-muted)" }}>
          {t.craft.suggestionsIntro}
        </p>
      </div>

      <div className="space-y-2">
        {alloys.map((alloy) => (
          <div key={alloy.id} className="flex flex-wrap items-center gap-2 text-sm">
            <TagIcons tags={alloy.tags ?? []} size={16} />
            <span className="font-medium" style={{ color: "var(--text)" }}>
              {locale === "fr" ? alloy.nameFr : alloy.nameEn}
            </span>
            <span style={{ color: "var(--text-muted)" }}>{locale === "fr" ? alloy.effectFr : alloy.effectEn}</span>
            <ConfidenceBadge confidence={alloy.confidence} note={alloy.note} />
          </div>
        ))}
        {fluxes.map((flux) => {
          const fromTag = guessElementTag(flux.fromTagsEn);
          return (
            <div key={flux.id} className="flex flex-wrap items-center gap-2 text-sm">
              <span className="font-medium" style={{ color: "var(--text)" }}>
                {locale === "fr" ? flux.nameFr : flux.nameEn}
              </span>
              <span className="inline-flex items-center gap-1.5" style={{ color: "var(--text-muted)" }}>
                {t.craft.convertsFrom} {fromTag && <ElementIcon tag={fromTag} size={16} />}
                {locale === "fr" ? flux.fromTagsFr : flux.fromTagsEn} {t.craft.convertsTo}{" "}
                <ElementIcon tag={flux.toTag} size={16} /> {locale === "fr" ? flux.toTagFr : flux.toTagEn}
              </span>
              <ConfidenceBadge confidence={flux.confidence} note={flux.note} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
