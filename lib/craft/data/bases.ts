import type { ItemBase } from "../types";

// A representative set of item bases, not an exhaustive database of every
// base in the game (that would need the same verified mod-weight data the
// research found doesn't reliably exist yet). Enough to demonstrate real
// crafting-planner logic across weapon/armour/jewellery archetypes; more
// bases are additive data, not an architecture change.
export const ITEM_BASES: ItemBase[] = [
  {
    id: "base-expert-wand",
    slot: "weapon",
    nameEn: "Expert Wand",
    nameFr: "Baguette Experte",
    descriptionEn: "A high-tier caster weapon base, commonly used for spell-damage builds.",
    descriptionFr: "Une base d'arme de lanceur de sort haut de gamme, couramment utilisée pour les builds à dégâts de sort.",
    maxPrefixes: 3,
    maxSuffixes: 3,
    confidence: "community",
  },
  {
    id: "base-advanced-body-armour-es",
    slot: "body-armour",
    nameEn: "Advanced Energy Shield Body Armour",
    nameFr: "Plastron Avancé à Bouclier d'Énergie",
    descriptionEn: "A pure Energy Shield body armour base, the default pick for most caster builds.",
    descriptionFr: "Un plastron purement orienté Bouclier d'Énergie, le choix par défaut pour la plupart des builds de lanceur de sort.",
    maxPrefixes: 3,
    maxSuffixes: 3,
    confidence: "community",
  },
  {
    id: "base-advanced-boots",
    slot: "boots",
    nameEn: "Advanced Boots",
    nameFr: "Bottes Avancées",
    descriptionEn: "A boots base used to stack movement speed, attributes and resistances.",
    descriptionFr: "Une base de bottes utilisée pour empiler vitesse de déplacement, caractéristiques et résistances.",
    maxPrefixes: 3,
    maxSuffixes: 3,
    confidence: "community",
  },
  {
    id: "base-onyx-amulet",
    slot: "amulet",
    nameEn: "Onyx Amulet",
    nameFr: "Amulette en Onyx",
    descriptionEn: "A high-tier amulet base favoured for hybrid attribute/offence rolls.",
    descriptionFr: "Une base d'amulette haut de gamme privilégiée pour des rolls hybrides caractéristiques/offensifs.",
    maxPrefixes: 3,
    maxSuffixes: 3,
    confidence: "community",
  },
];

export function findBase(id: string): ItemBase | undefined {
  return ITEM_BASES.find((b) => b.id === id);
}
