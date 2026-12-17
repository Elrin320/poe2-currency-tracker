"use client";

import { useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import CurrencyIcon from "@/components/CurrencyIcon";
import { iconUrlFor } from "@/lib/data/currency-icons";
import { enrichCurrency } from "@/lib/data/currency-i18n";
import { findMethod } from "@/lib/craft/data/methods";
import type { Confidence } from "@/lib/craft/types";

export interface MethodDisplay {
  name: string;
  category: string;
  description: string;
  requirement?: string;
  confidence?: Confidence;
  note?: string;
}

// category -> the generated-badge palette bucket used by CurrencyIcon (see
// components/CurrencyIcon.tsx's PALETTES) -- this is what makes each craft
// mechanic read as a distinct color even when no real hotlinked art exists
// for it yet (true for most Essences/Omens).
function paletteCategory(category: string): string {
  switch (category) {
    case "essence":
      return "Essence";
    case "omen":
      return "Omen";
    case "alloy":
      return "Alloy";
    case "flux":
      return "Flux";
    case "fracturing":
      return "Fracturing";
    case "basic-currency":
      return "Basic Currency";
    default:
      return "Other";
  }
}

export function resolveMethodDisplay(id: string, locale: "fr" | "en"): MethodDisplay {
  const method = findMethod(id);
  if (method) {
    return {
      name: locale === "fr" ? method.nameFr : method.nameEn,
      category: method.category,
      description: locale === "fr" ? method.summaryFr : method.summaryEn,
      requirement: method.requirements ? (locale === "fr" ? method.requirements.fr : method.requirements.en) : undefined,
      confidence: method.confidence,
      note: method.note,
    };
  }
  // Not one of the curated CraftMethods -- some strategy steps reference a
  // raw currency id directly (e.g. "exalted", "chaos", "regal"). Reuse the
  // same enrichment the rest of the site uses for the Currency Tracker, so
  // the name/description here always matches what's shown elsewhere.
  const enriched = enrichCurrency(id);
  return {
    name: locale === "fr" ? enriched.nameFr : enriched.nameEn,
    category: "basic-currency",
    description: locale === "fr" ? enriched.descriptionFr : enriched.descriptionEn,
  };
}

function MethodTooltip({ display }: { display: MethodDisplay }) {
  const { t } = useI18n();
  return (
    <div
      className="absolute left-1/2 bottom-full z-50 mb-2 w-64 -translate-x-1/2 border p-3 text-left shadow-lg"
      style={{ background: "var(--bg-panel-raised)", borderColor: "var(--border-bright)" }}
      role="tooltip"
    >
      <div className="font-[var(--font-display)] text-sm mb-1" style={{ color: "var(--bronze-bright)" }}>
        {display.name}
      </div>
      {display.description && (
        <p className="text-xs leading-snug" style={{ color: "var(--text)" }}>
          {display.description}
        </p>
      )}
      {display.requirement && (
        <p className="text-xs font-medium mt-1.5" style={{ color: "var(--oxide-bright)" }}>
          {display.requirement}
        </p>
      )}
      {display.confidence && display.confidence !== "official" && (
        <p className="text-[11px] italic mt-1.5" style={{ color: "var(--text-muted)" }}>
          {t.craft.confidence[display.confidence]}
          {display.note ? ` -- ${display.note}` : ""}
        </p>
      )}
    </div>
  );
}

export default function MethodIcon({ id, size = 20 }: { id: string; size?: number }) {
  const { locale } = useI18n();
  const [hover, setHover] = useState(false);
  const display = resolveMethodDisplay(id, locale);

  return (
    <span
      className="relative inline-flex"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      tabIndex={0}
    >
      <CurrencyIcon src={iconUrlFor(id)} alt={display.name} category={paletteCategory(display.category)} size={size} />
      {hover && <MethodTooltip display={display} />}
    </span>
  );
}
