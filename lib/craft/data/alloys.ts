import type { AlloyVariant, FluxVariant } from "../types";

// Specific Alloy variants. GGG's own 1.0.0 patch notes only confirm that
// Alloys exist and are still active (the Celestial Alloy rebalance, and the
// Sinistral/Dextral Crystallisation Omens now working with them) -- they do
// not list effects. Everything below comes from community datamining
// (primarily poe2wiki.net's per-item pages, cross-checked against a second
// source where possible), originally documented for patch 0.5. GGG has not
// republished a full list for 1.0.0, and several third-party summaries
// directly contradict each other on specific numbers or even which slot an
// Alloy applies to -- so every entry here is "uncertain" until someone
// cross-checks it in-game on the current patch, and the numeric ranges
// shown are the ones found, not independently re-verified.
export const ALLOY_VARIANTS: AlloyVariant[] = [
  {
    id: "alloy-mystic-helmet",
    nameEn: "Mystic Alloy",
    nameFr: "Alliage Mystique",
    slot: "helmet",
    effectEn: "Spell Skills have (10-15)% increased Area of Effect",
    effectFr: "Les Compétences de Sort ont une Zone d'Effet augmentée de (10-15)%",
    tags: ["area-of-effect"],
    confidence: "uncertain",
    note: "Sourced from a single wiki page (poe2db.tw mirror); a second community source claims this Alloy's slot and effect are undocumented/hidden, so treat the slot assignment as unconfirmed.",
  },
  {
    id: "alloy-expansive-gloves",
    nameEn: "Expansive Alloy",
    nameFr: "Alliage Expansif",
    slot: "gloves",
    effectEn: "Remnants can be collected from (35-50)% further away",
    effectFr: "Les Reliquats peuvent être collectés depuis (35-50)% plus loin",
    confidence: "community",
  },
  {
    id: "alloy-runic-ring",
    nameEn: "Runic Alloy",
    nameFr: "Alliage Runique",
    slot: "ring",
    effectEn: "+(25-30) to maximum Runic Ward",
    effectFr: "+(25-30) au Bouclier Runique maximal",
    confidence: "community",
    note: "A second source lists a different Runic Alloy effect on Amulet (increased maximum Runic Barrier) -- the two may be separate per-slot versions of the same Alloy rather than a conflict.",
  },
  {
    id: "alloy-tantalum-body-armour",
    nameEn: "Tantalum Alloy",
    nameFr: "Alliage de Tantale",
    slot: "body-armour",
    effectEn: "+75% to Fire Resistance (community sources also mention an unconfirmed hidden Physical Damage Reduction bonus)",
    effectFr: "+75% de Résistance au Feu (des sources communautaires mentionnent aussi un bonus caché non confirmé de Réduction des Dégâts Physiques)",
    tags: ["fire-res"],
    confidence: "uncertain",
    note: "The hidden secondary effect is explicitly flagged as unconfirmed by the source it came from -- shown here for completeness, not as fact.",
  },
  {
    id: "alloy-swift-gloves",
    nameEn: "Swift Alloy",
    nameFr: "Alliage Véloce",
    slot: "gloves",
    effectEn: "(8-10)% increased Cast Speed",
    effectFr: "Vitesse d'Incantation augmentée de (8-10)%",
    tags: ["cast-speed"],
    confidence: "uncertain",
    note: "The same Alloy name is reported with different effects on different slots (Gloves/Ring/Belt/Shield) by the same source -- likely several distinct per-slot Alloys sharing a name, not independently confirmed.",
  },
  {
    id: "alloy-imbued-weapon",
    nameEn: "Imbued Alloy",
    nameFr: "Alliage Imprégné",
    slot: "weapon",
    effectEn: "(15-20)% increased chance to inflict Elemental Ailments",
    effectFr: "Chances d'infliger des Altérations Élémentaires augmentées de (15-20)%",
    confidence: "uncertain",
  },
];

export const ALLOY_ACQUISITION_NOTE = {
  en: "As of patch 0.5, Alloys were unlocked via Remnant encounters after completing Farrow's quest in Act 2. GGG's 1.0.0 patch notes don't re-describe acquisition, so this hasn't been reconfirmed on the current patch.",
  fr: "Depuis le patch 0.5, les Alliages se débloquaient via des rencontres de Reliquats après avoir terminé la quête de Farrow en Acte 2. Les notes de patch 1.0.0 de GGG ne redécrivent pas l'acquisition -- non reconfirmé sur le patch actuel.",
};

// Fluxes: cross-referenced between the official 1.0.0 patch notes (which
// confirm the *scope* changed: "a single random modifier" instead of
// potentially transforming several at once) and current community item
// pages, which independently agree on direction (which tags transform into
// which). This is the strongest-evidence entry in the whole Flux family --
// confidence is "community" rather than "official" only because the exact
// wording comes from a mirrored item page, not the patch notes themselves.
export const FLUX_VARIANTS: FluxVariant[] = [
  {
    id: "flux-chilling",
    nameEn: "Chilling Flux",
    nameFr: "Flux Glacial",
    fromTagsEn: "Fire or Lightning Resistance",
    fromTagsFr: "Résistance au Feu ou à la Foudre",
    toTagEn: "Cold Resistance",
    toTagFr: "Résistance au Froid",
    toTag: "cold-res",
    confidence: "community",
    note: "Confirmed as a single-modifier effect as of 1.0.0 -- older mirrors of this item's text still describe converting every matching modifier at once (the pre-1.0.0 behaviour).",
  },
  {
    id: "flux-blazing",
    nameEn: "Blazing Flux",
    nameFr: "Flux Ardent",
    fromTagsEn: "Cold or Lightning Resistance",
    fromTagsFr: "Résistance au Froid ou à la Foudre",
    toTagEn: "Fire Resistance",
    toTagFr: "Résistance au Feu",
    toTag: "fire-res",
    confidence: "community",
  },
  {
    id: "flux-crackling",
    nameEn: "Crackling Flux",
    nameFr: "Flux Crépitant",
    fromTagsEn: "Fire or Cold Resistance",
    fromTagsFr: "Résistance au Feu ou au Froid",
    toTagEn: "Lightning Resistance",
    toTagFr: "Résistance à la Foudre",
    toTag: "lightning-res",
    confidence: "community",
  },
  {
    id: "flux-void",
    nameEn: "Void Flux",
    nameFr: "Flux du Néant",
    fromTagsEn: "Fire, Cold or Lightning Resistance",
    fromTagsFr: "Résistance au Feu, au Froid ou à la Foudre",
    toTagEn: "Chaos Resistance",
    toTagFr: "Résistance au Chaos",
    toTag: "chaos-res",
    confidence: "community",
  },
];

export const FLUX_ACQUISITION_NOTE = {
  en: "All four Fluxes are reported at item drop level 65 (endgame content), applied to a Magic or Rare item, stack size 10.",
  fr: "Les quatre Flux sont signalés à partir du niveau d'objet 65 (contenu endgame), applicables à un objet Magique ou Rare, taille de pile 10.",
};
