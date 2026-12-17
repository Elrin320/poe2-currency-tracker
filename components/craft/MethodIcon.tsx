"use client";

import { useI18n } from "@/lib/i18n/context";
import CurrencyIcon from "@/components/CurrencyIcon";
import { iconUrlFor } from "@/lib/data/currency-icons";
import { findMethod } from "@/lib/craft/data/methods";

// A handful of strategy steps reference a raw currency id directly (e.g.
// "exalted", "chaos", "regal") rather than one of the curated CraftMethod
// entries (essences/omens/alloy/flux/fracturing-orb all have their own
// entry) -- these names back that up so the step still shows a real label
// and a real icon instead of a bare id string.
const RAW_CURRENCY_NAMES: Record<string, { en: string; fr: string }> = {
  exalted: { en: "Exalted Orb", fr: "Orbe Exaltée" },
  chaos: { en: "Chaos Orb", fr: "Orbe Chaotique" },
  regal: { en: "Regal Orb", fr: "Orbe Royale" },
  annul: { en: "Orb of Annulment", fr: "Orbe d'Annulation" },
  divine: { en: "Divine Orb", fr: "Orbe Divine" },
  alch: { en: "Orb of Alchemy", fr: "Orbe d'Alchimie" },
  vaal: { en: "Vaal Orb", fr: "Orbe Vaal" },
  transmutation: { en: "Orb of Transmutation", fr: "Orbe de Transmutation" },
  aug: { en: "Orb of Augmentation", fr: "Orbe d'Augmentation" },
};

export function resolveMethodDisplay(id: string, locale: "fr" | "en"): { name: string; category: string } {
  const method = findMethod(id);
  if (method) {
    return { name: locale === "fr" ? method.nameFr : method.nameEn, category: method.category };
  }
  const raw = RAW_CURRENCY_NAMES[id];
  if (raw) {
    return { name: locale === "fr" ? raw.fr : raw.en, category: "basic-currency" };
  }
  return { name: id, category: "other" };
}

// category -> the generated-badge palette bucket used by CurrencyIcon (see
// components/CurrencyIcon.tsx's PALETTES) -- anything not "Basic Currency"
// or "Shards" falls back to "Other" there, this just keeps raw currencies
// visually grouped with the rest of the site's currency badges.
function paletteCategory(category: string): string {
  return category === "basic-currency" ? "Basic Currency" : "Other";
}

export default function MethodIcon({ id, size = 20 }: { id: string; size?: number }) {
  const { locale } = useI18n();
  const { name, category } = resolveMethodDisplay(id, locale);
  return <CurrencyIcon src={iconUrlFor(id)} alt={name} category={paletteCategory(category)} size={size} />;
}
