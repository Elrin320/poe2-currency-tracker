// Fluxes' "from" side (FluxVariant.fromTagsEn/Fr) is free text, not a tag id
// like `toTag` is -- this guesses the matching ElementIcon tag from that
// text purely for the visual "convert X -> Y" display, never for planner
// logic (which only ever uses the real `toTag` field).
export function guessElementTag(text: string): string | null {
  if (/fire/i.test(text)) return "fire";
  if (/cold/i.test(text)) return "cold";
  if (/lightning/i.test(text)) return "lightning";
  if (/chaos/i.test(text)) return "chaos-damage";
  return null;
}
