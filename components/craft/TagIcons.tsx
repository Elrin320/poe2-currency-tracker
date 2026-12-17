"use client";

import { useI18n } from "@/lib/i18n/context";
import ElementIcon, { elementLabel, hasElementIcon } from "./ElementIcon";

// Renders a compact row of ElementIcons for a mod/affix's tags, each with a
// tooltip naming the stat family in the current locale. Tags with no
// matching glyph (ElementIcon.tsx) are silently skipped rather than showing
// a placeholder.
export default function TagIcons({ tags, size = 15, max = 4 }: { tags: string[]; size?: number; max?: number }) {
  const { locale } = useI18n();
  const shown = tags.filter(hasElementIcon).slice(0, max);
  if (shown.length === 0) return null;
  return (
    <span className="inline-flex items-center gap-1">
      {shown.map((tag) => (
        <span key={tag} title={elementLabel(tag, locale)}>
          <ElementIcon tag={tag} size={size} />
        </span>
      ))}
    </span>
  );
}
