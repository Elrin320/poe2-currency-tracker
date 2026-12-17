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
  {
    id: "base-ornate-helmet",
    slot: "helmet",
    nameEn: "Ornate Helmet",
    nameFr: "Casque Orné",
    descriptionEn: "A high-tier helmet base, commonly used for Energy Shield or hybrid defence builds.",
    descriptionFr: "Une base de casque haut de gamme, couramment utilisée pour les builds à Bouclier d'Énergie ou défense hybride.",
    maxPrefixes: 3,
    maxSuffixes: 3,
    confidence: "community",
  },
  {
    id: "base-ornate-gloves",
    slot: "gloves",
    nameEn: "Ornate Gloves",
    nameFr: "Gants Ornés",
    descriptionEn: "A high-tier gloves base, used to stack attack or spell offence stats alongside defences.",
    descriptionFr: "Une base de gants haut de gamme, utilisée pour empiler des statistiques offensives (attaque ou sort) en plus des défenses.",
    maxPrefixes: 3,
    maxSuffixes: 3,
    confidence: "community",
  },
  {
    id: "base-reinforced-tower-shield",
    slot: "shield",
    nameEn: "Reinforced Tower Shield",
    nameFr: "Bouclier-Tour Renforcé",
    descriptionEn: "A high-tier shield base offering a Spirit or Energy Shield-focused defensive roll.",
    descriptionFr: "Une base de bouclier haut de gamme offrant un roll défensif orienté Esprit ou Bouclier d'Énergie.",
    maxPrefixes: 3,
    maxSuffixes: 3,
    confidence: "community",
  },
  {
    id: "base-two-stone-ring",
    slot: "ring",
    nameEn: "Two-Stone Ring",
    nameFr: "Anneau à Deux Pierres",
    descriptionEn: "A ring base favoured for stacking elemental resistances and attributes.",
    descriptionFr: "Une base d'anneau privilégiée pour empiler résistances élémentaires et caractéristiques.",
    maxPrefixes: 3,
    maxSuffixes: 3,
    confidence: "community",
  },
  {
    id: "base-heavy-belt",
    slot: "belt",
    nameEn: "Heavy Belt",
    nameFr: "Ceinture Lourde",
    descriptionEn: "A belt base used for stacking Life and flask-related suffixes.",
    descriptionFr: "Une base de ceinture utilisée pour empiler la Vie et des suffixes liés aux flasques.",
    maxPrefixes: 3,
    maxSuffixes: 3,
    confidence: "community",
  },
];

export function findBase(id: string): ItemBase | undefined {
  return ITEM_BASES.find((b) => b.id === id);
}
