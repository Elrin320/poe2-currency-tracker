import type { Confidence } from "../types";

// Which Essences actually exist, and what each one guarantees -- so the
// planner can check "is there really an Essence for this modifier" instead
// of always inserting an Essence step with a hedge like "not every modifier
// has a matching Essence, verify one exists." That hedge was itself the
// problem: it let the planner recommend a step that might not be possible.
//
// Sourced from conquestcapped.com/guides/path-of-exile-2/essences/, which
// states its own list (19 base essence families, Lesser/Normal/Greater/
// Perfect tiers) is "taken from the game data" for the 1.0 release -- a
// community aggregator, not GGG's own patch notes, so this stays
// "community" confidence like the rest of mods.ts. Two extrapolation steps
// on top of that source, both erring toward *fewer* false matches:
//   1. The source describes applicability in general terms ("Armour, Belt,
//      Jewellery"); this maps that onto this project's own 13-item-class
//      vocabulary (mods.ts/bases.ts), and only to classes we're reasonably
//      confident about -- a class left out here just means "we don't
//      independently verify this essence targets it", not "it doesn't".
//   2. Each essence's modifier is mapped to the SAME tag vocabulary used by
//      mods.ts' deriveTags(), so matching re-uses that one keyword table
//      rather than a second, parallel guess at what counts as "fire" etc.
// Essence of Command (Sceptre-only) is included with an empty itemClasses
// list on purpose: this project has no Sceptre base, so it should never
// match anything here rather than silently being dropped.
export interface EssenceFamily {
  id: string;
  nameEn: string;
  nameFr: string;
  tags: string[]; // matches if ANY of these appears in the target mod's own tags
  itemClasses: string[]; // Mod.itemClass / ItemBase.itemClass values this can roll on
  confidence: Confidence;
  note?: string;
}

const ARMOUR_BELT_JEWELLERY = ["Body Armours", "Boots", "Gloves", "Helmets", "Bucklers", "Belts", "Amulets", "Rings"];
const MARTIAL_WEAPONS = ["Crossbows", "One Hand Swords", "Two Hand Maces"];
const ALL_WEAPONS = [...MARTIAL_WEAPONS, "Wands", "Quivers"];
const ALL_ITEM_CLASSES = [
  "Wands",
  "Crossbows",
  "One Hand Swords",
  "Two Hand Maces",
  "Body Armours",
  "Boots",
  "Gloves",
  "Helmets",
  "Bucklers",
  "Belts",
  "Amulets",
  "Rings",
  "Quivers",
];

export const ESSENCE_FAMILIES: EssenceFamily[] = [
  {
    id: "essence-body",
    nameEn: "Essence of the Body",
    nameFr: "Essence du Corps",
    tags: ["life"],
    itemClasses: ARMOUR_BELT_JEWELLERY,
    confidence: "community",
  },
  {
    id: "essence-mind",
    nameEn: "Essence of the Mind",
    nameFr: "Essence de l'Esprit",
    tags: ["mana"],
    itemClasses: ["Belts", "Boots", "Gloves", "Helmets", "Amulets", "Rings"],
    confidence: "community",
    note: "Source lists this applying to Belt/Boots/Gloves/Helmet/Jewellery but not Body Armour.",
  },
  {
    id: "essence-enhancement",
    nameEn: "Essence of Enhancement",
    nameFr: "Essence d'Amélioration",
    tags: ["armour", "evasion", "energy-shield"],
    itemClasses: ["Body Armours", "Boots", "Gloves", "Helmets", "Bucklers", "Amulets"],
    confidence: "community",
  },
  {
    id: "essence-abrasion",
    nameEn: "Essence of Abrasion",
    nameFr: "Essence d'Abrasion",
    tags: ["physical"],
    itemClasses: ALL_WEAPONS,
    confidence: "community",
  },
  {
    id: "essence-flames",
    nameEn: "Essence of Flames",
    nameFr: "Essence des Flammes",
    tags: ["fire"],
    itemClasses: ALL_WEAPONS,
    confidence: "community",
  },
  {
    id: "essence-insulation",
    nameEn: "Essence of Insulation",
    nameFr: "Essence d'Isolation",
    tags: ["fire-res"],
    itemClasses: ARMOUR_BELT_JEWELLERY,
    confidence: "community",
  },
  {
    id: "essence-ice",
    nameEn: "Essence of Ice",
    nameFr: "Essence de Glace",
    tags: ["cold"],
    itemClasses: ALL_WEAPONS,
    confidence: "community",
  },
  {
    id: "essence-thawing",
    nameEn: "Essence of Thawing",
    nameFr: "Essence de Dégel",
    tags: ["cold-res"],
    itemClasses: ARMOUR_BELT_JEWELLERY,
    confidence: "community",
  },
  {
    id: "essence-electricity",
    nameEn: "Essence of Electricity",
    nameFr: "Essence d'Électricité",
    tags: ["lightning"],
    itemClasses: ALL_WEAPONS,
    confidence: "community",
  },
  {
    id: "essence-grounding",
    nameEn: "Essence of Grounding",
    nameFr: "Essence de Mise à la Terre",
    tags: ["lightning-res"],
    itemClasses: ARMOUR_BELT_JEWELLERY,
    confidence: "community",
  },
  {
    id: "essence-ruin",
    nameEn: "Essence of Ruin",
    nameFr: "Essence de Ruine",
    tags: ["chaos-res"],
    itemClasses: ARMOUR_BELT_JEWELLERY,
    confidence: "community",
  },
  {
    id: "essence-command",
    nameEn: "Essence of Command",
    nameFr: "Essence de Commandement",
    tags: ["minion-skills"],
    itemClasses: [], // Sceptre-only in-game; no Sceptre base in this project, so this never matches
    confidence: "community",
    note: "Sceptre-only essence (Presence/aura effects) -- this project has no Sceptre base to check it against.",
  },
  {
    id: "essence-battle",
    nameEn: "Essence of Battle",
    nameFr: "Essence de Bataille",
    tags: ["accuracy"],
    itemClasses: [...MARTIAL_WEAPONS, "Gloves", "Quivers"],
    confidence: "community",
  },
  {
    id: "essence-sorcery",
    nameEn: "Essence of Sorcery",
    nameFr: "Essence de Sorcellerie",
    tags: ["spell-damage"],
    itemClasses: ["Wands"],
    confidence: "community",
  },
  {
    id: "essence-haste",
    nameEn: "Essence of Haste",
    nameFr: "Essence de Hâte",
    tags: ["attack-speed"],
    itemClasses: MARTIAL_WEAPONS,
    confidence: "community",
  },
  {
    id: "essence-alacrity",
    nameEn: "Essence of Alacrity",
    nameFr: "Essence d'Alacrité",
    tags: ["cast-speed"],
    itemClasses: ["Wands"],
    confidence: "community",
  },
  {
    id: "essence-infinite",
    nameEn: "Essence of the Infinite",
    nameFr: "Essence de l'Infini",
    tags: ["attributes"],
    itemClasses: ALL_ITEM_CLASSES,
    confidence: "community",
  },
  {
    id: "essence-seeking",
    nameEn: "Essence of Seeking",
    nameFr: "Essence de Quête",
    tags: ["crit"],
    itemClasses: [...MARTIAL_WEAPONS, "Wands"],
    confidence: "community",
  },
  {
    id: "essence-opulence",
    nameEn: "Essence of Opulence",
    nameFr: "Essence d'Opulence",
    tags: ["rarity"],
    itemClasses: ["Boots", "Gloves", "Helmets", "Amulets", "Rings"],
    confidence: "community",
  },
];

// Is there a real Essence that guarantees a modifier sharing one of these
// tags, on this item class? Returns the first match (families are ordered
// so an elemental/life/mana match comes before the broad "Infinite"/
// attributes catch-all) or null -- null means "don't suggest an Essence
// step for this", not "we're not sure".
export function findMatchingEssence(itemClass: string, tags: string[]): EssenceFamily | null {
  if (tags.length === 0) return null;
  const tagSet = new Set(tags);
  return ESSENCE_FAMILIES.find((e) => e.itemClasses.includes(itemClass) && e.tags.some((t) => tagSet.has(t))) ?? null;
}
