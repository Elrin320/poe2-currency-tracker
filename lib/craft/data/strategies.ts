import type { Strategy } from "../types";

// Pre-written guides for the library. Each one is a real, mechanically
// sound sequence built from the methods in methods.ts -- not a probability
// claim, just a sound order of operations plus honest risk labels.
export const STRATEGIES: Strategy[] = [
  {
    id: "strategy-wand-spell-caster-balanced",
    baseId: "base-expert-wand",
    targetAffixIds: ["affix-spell-damage", "affix-cast-speed"],
    tier: "balanced",
    titleEn: "Spell Damage + Cast Speed Wand (balanced)",
    titleFr: "Baguette Dégâts de Sort + Vitesse d'Incantation (équilibré)",
    summaryEn:
      "Guarantee one of the two mods with an Essence so a chaos-spam doesn't have to find both at once, then target the second with an Exalted Orb and a homogenising Omen.",
    summaryFr:
      "Garantir l'un des deux affixes avec une Essence pour que le spam de Chaos n'ait pas à trouver les deux en même temps, puis cibler le second avec une Orbe Exaltée et un Augure homogénéisant.",
    overallRisk: "medium",
    confidence: "community",
    steps: [
      {
        methodId: "essence-normal",
        goalEn: "Use an Essence of the matching family to guarantee the Spell Damage prefix on a Magic wand, upgrading it to Rare.",
        goalFr: "Utiliser une Essence de la famille correspondante pour garantir le préfixe Dégâts de Sort sur une baguette Magique, la faisant passer Rare.",
        risk: "low",
        alternativeEn: "Cheaper: roll a Magic item with Orb of Alteration until the prefix appears, then Regal -- much slower but avoids essence cost.",
        alternativeFr: "Moins cher : roll un objet Magique à l'Orbe d'Altération jusqu'à obtenir le préfixe, puis Orbe Royale -- bien plus lent mais évite le coût de l'essence.",
      },
      {
        methodId: "exalted",
        omenIds: ["omen-homogenising-exaltation"],
        goalEn: "Add the Cast Speed suffix while forcing the Exalted Orb to add a modifier of the same tag family already represented, improving the odds it lands a usable suffix instead of an unrelated one.",
        goalFr: "Ajouter le suffixe Vitesse d'Incantation en forçant l'Orbe Exaltée à ajouter un affixe de la même famille de tag déjà présente, améliorant les chances d'obtenir un suffixe utile plutôt que sans rapport.",
        risk: "medium",
        alternativeEn: "If this doesn't land the right suffix, Annul the unwanted one (ideally with a directional Omen) and try again rather than scrapping the base.",
        alternativeFr: "Si cela ne donne pas le bon suffixe, annuler celui qui ne convient pas (idéalement avec un Augure directionnel) et retenter plutôt que d'abandonner la base.",
      },
    ],
  },
  {
    id: "strategy-wand-spell-caster-god-roll",
    baseId: "base-expert-wand",
    targetAffixIds: ["affix-spell-damage", "affix-cast-speed", "affix-fire-damage"],
    tier: "god-roll",
    titleEn: "Triple-mod Fire Spell Wand (god roll)",
    titleFr: "Baguette Sort de Feu triple affixe (god roll)",
    summaryEn:
      "Once the item has all three target mods at a good tier, Fracture the best one so later attempts to improve the rest can never accidentally destroy it.",
    summaryFr:
      "Une fois que l'objet a les trois affixes cibles à un bon palier, fracturer le meilleur pour qu'aucune tentative future d'amélioration du reste ne puisse accidentellement le détruire.",
    overallRisk: "high",
    confidence: "community",
    steps: [
      {
        methodId: "essence-normal",
        goalEn: "Guarantee the Fire Damage prefix via a matching Essence on a Magic base.",
        goalFr: "Garantir le préfixe Dégâts de Feu via une Essence correspondante sur une base Magique.",
        risk: "low",
      },
      {
        methodId: "exalted",
        omenIds: ["omen-homogenising-exaltation"],
        goalEn: "Push for the Spell Damage prefix, homogenising toward the existing fire/spell tag.",
        goalFr: "Viser le préfixe Dégâts de Sort, en homogénéisant vers le tag feu/sort déjà présent.",
        risk: "medium",
      },
      {
        methodId: "exalted",
        goalEn: "Add the Cast Speed suffix with a plain Exalted Orb once both prefixes are acceptable.",
        goalFr: "Ajouter le suffixe Vitesse d'Incantation avec une Orbe Exaltée simple une fois les deux préfixes acceptables.",
        risk: "medium",
        alternativeEn: "Use Omen of Dextral Exaltation to force a suffix slot if the item still has room on both sides.",
        alternativeFr: "Utiliser l'Augure d'Exaltation Dextre pour forcer un emplacement de suffixe si l'objet a encore de la place des deux côtés.",
      },
      {
        methodId: "fracturing-orb",
        goalEn: "Fracture the best-rolled modifier (usually the highest-tier Fire or Spell Damage) so it survives any further gambling on the remaining mods.",
        goalFr: "Fracturer l'affixe le mieux roll (généralement le Dégât de Feu ou de Sort de plus haut palier) pour qu'il survive à tout pari ultérieur sur les affixes restants.",
        risk: "low",
        alternativeEn: "Skip fracturing if you're happy with the item as-is -- it's a safety net for further gambling, not mandatory.",
        alternativeFr: "Sauter la fracture si l'objet convient déjà -- c'est un filet de sécurité pour la suite, pas une obligation.",
      },
    ],
  },
  {
    id: "strategy-es-armour-economic",
    baseId: "base-advanced-body-armour-es",
    targetAffixIds: ["affix-max-es", "affix-max-life"],
    tier: "economic",
    titleEn: "Life + Energy Shield Armour (economic)",
    titleFr: "Plastron Vie + Bouclier d'Énergie (économique)",
    summaryEn:
      "The cheapest approach: spam Chaos Orbs on a Rare base and stop as soon as both desired mods coexist. No guarantees, but each attempt is inexpensive.",
    summaryFr:
      "L'approche la moins chère : spammer des Orbes Chaotiques sur une base Rare et s'arrêter dès que les deux affixes voulus coexistent. Aucune garantie, mais chaque tentative est peu coûteuse.",
    overallRisk: "high",
    confidence: "community",
    steps: [
      {
        methodId: "chaos",
        goalEn: "Re-roll the item's modifiers repeatedly until both Life and Energy Shield appear together.",
        goalFr: "Relancer les affixes de l'objet à répétition jusqu'à ce que Vie et Bouclier d'Énergie apparaissent ensemble.",
        risk: "high",
        alternativeEn: "If one of the two mods keeps appearing but not the other, switch to the balanced strategy below instead of continuing to spam blindly.",
        alternativeFr: "Si l'un des deux affixes revient souvent mais pas l'autre, passer à la stratégie équilibrée ci-dessous plutôt que de continuer à spammer à l'aveugle.",
      },
    ],
  },
  {
    id: "strategy-es-armour-balanced",
    baseId: "base-advanced-body-armour-es",
    targetAffixIds: ["affix-max-es", "affix-max-life", "affix-chaos-res"],
    tier: "balanced",
    titleEn: "Life + Energy Shield + Chaos Res Armour (balanced)",
    titleFr: "Plastron Vie + Bouclier d'Énergie + Résistance au Chaos (équilibré)",
    summaryEn:
      "Guarantee the rarest of the three mods (Chaos Resistance) first via Essence, then gamble only on the two common ones, which come up far more often.",
    summaryFr:
      "Garantir d'abord le plus rare des trois affixes (Résistance au Chaos) via Essence, puis ne miser que sur les deux affixes courants, qui apparaissent bien plus souvent.",
    overallRisk: "medium",
    confidence: "community",
    steps: [
      {
        methodId: "essence-normal",
        goalEn: "Guarantee the Chaos Resistance suffix -- the rarest of the three target mods -- via a matching Essence.",
        goalFr: "Garantir le suffixe Résistance au Chaos -- le plus rare des trois affixes visés -- via une Essence correspondante.",
        risk: "low",
      },
      {
        methodId: "chaos",
        omenIds: ["omen-whittling"],
        goalEn: "If an unwanted modifier appears, use Omen of Whittling so the Chaos Orb removes the weakest modifier rather than risking the Chaos Resistance suffix just added.",
        goalFr: "Si un affixe indésirable apparaît, utiliser l'Augure d'Érosion pour que l'Orbe Chaotique retire l'affixe le plus faible plutôt que de risquer le suffixe de Résistance au Chaos tout juste ajouté.",
        risk: "medium",
        alternativeEn: "Without the Omen, a plain Chaos Orb could remove the guaranteed mod -- only safe once you're happy to re-guarantee it if that happens.",
        alternativeFr: "Sans l'Augure, une Orbe Chaotique simple pourrait retirer l'affixe garanti -- acceptable seulement si vous êtes prêt à le regarantir le cas échéant.",
      },
    ],
  },
  {
    id: "strategy-boots-movement-resists",
    baseId: "base-advanced-boots",
    targetAffixIds: ["affix-move-speed", "affix-fire-res", "affix-max-life"],
    tier: "balanced",
    titleEn: "Movement Speed + Fire Res + Life Boots (balanced)",
    titleFr: "Bottes Vitesse de Déplacement + Résistance au Feu + Vie (équilibré)",
    summaryEn:
      "Movement Speed only rolls as a suffix on boots and competes with other suffixes, so lock it in with an Essence before chasing the two prefixes.",
    summaryFr:
      "La Vitesse de Déplacement ne roll qu'en suffixe sur les bottes et entre en concurrence avec d'autres suffixes : la verrouiller avec une Essence avant de viser les deux préfixes.",
    overallRisk: "medium",
    confidence: "community",
    steps: [
      {
        methodId: "essence-normal",
        goalEn: "Guarantee Movement Speed via a matching Essence on a Magic boots base.",
        goalFr: "Garantir la Vitesse de Déplacement via une Essence correspondante sur une base de bottes Magique.",
        risk: "low",
      },
      {
        methodId: "regal",
        goalEn: "Regal to Rare, adding one random modifier -- with luck, one of the two remaining prefixes.",
        goalFr: "Royaliser vers Rare, ajoutant un affixe aléatoire -- avec de la chance, l'un des deux préfixes restants.",
        risk: "medium",
      },
      {
        methodId: "exalted",
        omenIds: ["omen-sinistral-exaltation"],
        goalEn: "Force the remaining open prefix slot with a directional Exalted Orb to add Life or Fire Resistance.",
        goalFr: "Forcer l'emplacement de préfixe restant avec une Orbe Exaltée directionnelle pour ajouter Vie ou Résistance au Feu.",
        risk: "medium",
      },
    ],
  },
];

STRATEGIES.push(
  {
    id: "strategy-boots-flux-conversion",
    baseId: "base-advanced-boots",
    targetAffixIds: ["affix-fire-res"],
    tier: "economic",
    titleEn: "Already have Cold/Lightning Res boots? Convert instead of re-rolling",
    titleFr: "Déjà des bottes avec Résistance au Froid/Foudre ? Convertir plutôt que relancer",
    summaryEn:
      "If a Magic or Rare item already rolled an unwanted Cold or Lightning Resistance modifier, a matching Flux can convert it directly to Fire Resistance -- far cheaper than scrapping the item and starting over.",
    summaryFr:
      "Si un objet Magique ou Rare a déjà un affixe de Résistance au Froid ou à la Foudre indésirable, un Flux correspondant peut le convertir directement en Résistance au Feu -- bien moins cher que d'abandonner l'objet pour recommencer.",
    overallRisk: "low",
    confidence: "community",
    note: "Relies on the Flux mechanic -- see its confidence note: scope (single random modifier) is confirmed in the 1.0.0 patch notes, exact element pairs come from cross-checked community item pages.",
    steps: [
      {
        methodId: "flux",
        goalEn: "Apply Blazing Flux to transform the existing Cold or Lightning Resistance modifier into Fire Resistance.",
        goalFr: "Appliquer un Flux Ardent pour transformer l'affixe de Résistance au Froid ou à la Foudre existant en Résistance au Feu.",
        risk: "low",
        alternativeEn: "If the item has no matching modifier to convert yet, use the balanced Essence approach instead to add Fire Resistance directly.",
        alternativeFr: "Si l'objet n'a pas encore d'affixe correspondant à convertir, utiliser plutôt l'approche équilibrée par Essence pour ajouter directement la Résistance au Feu.",
      },
    ],
  },
  {
    id: "strategy-gloves-attack-spell-hybrid",
    baseId: "base-ornate-gloves",
    targetAffixIds: ["affix-attack-speed", "affix-gloves-spell-damage"],
    tier: "balanced",
    titleEn: "Attack Speed + Spell Damage Gloves (hybrid, balanced)",
    titleFr: "Gants Vitesse d'Attaque + Dégâts des Sorts (hybride, équilibré)",
    summaryEn: "Guarantee the prefix (Spell Damage) via Essence first, then chase the suffix (Attack Speed) with a directional Exalted Orb.",
    summaryFr: "Garantir d'abord le préfixe (Dégâts des Sorts) via Essence, puis viser le suffixe (Vitesse d'Attaque) avec une Orbe Exaltée directionnelle.",
    overallRisk: "medium",
    confidence: "community",
    steps: [
      {
        methodId: "essence-normal",
        goalEn: "Guarantee Spell Damage via a matching Essence on a Magic gloves base.",
        goalFr: "Garantir les Dégâts des Sorts via une Essence correspondante sur une base de gants Magique.",
        risk: "low",
      },
      {
        methodId: "exalted",
        omenIds: ["omen-dextral-exaltation"],
        goalEn: "Force the suffix slot with a directional Exalted Orb to add Attack Speed.",
        goalFr: "Forcer l'emplacement de suffixe avec une Orbe Exaltée directionnelle pour ajouter la Vitesse d'Attaque.",
        risk: "medium",
        alternativeEn: "An Alloy that happens to fix the exact modifier you want (see the Alloy reference list) can substitute for the Exalted Orb step, but confirm its current effect in-game first -- the data is only partially verified for 1.0.0.",
        alternativeFr: "Un Alliage qui fixe précisément l'affixe voulu (voir la liste de référence des Alliages) peut remplacer l'étape d'Orbe Exaltée, mais vérifiez son effet actuel en jeu d'abord -- les données ne sont que partiellement vérifiées pour la 1.0.0.",
      },
    ],
  },
  {
    id: "strategy-shield-spirit-es",
    baseId: "base-reinforced-tower-shield",
    targetAffixIds: ["affix-spirit", "affix-shield-es"],
    tier: "balanced",
    titleEn: "Spirit + Energy Shield Shield (balanced)",
    titleFr: "Bouclier Esprit + Bouclier d'Énergie (équilibré)",
    summaryEn: "Guarantee Spirit via Essence (it competes with fewer prefixes on this base), then chase Energy Shield with a plain Exalted Orb.",
    summaryFr: "Garantir l'Esprit via Essence (il entre en concurrence avec moins de préfixes sur cette base), puis viser le Bouclier d'Énergie avec une Orbe Exaltée simple.",
    overallRisk: "medium",
    confidence: "community",
    steps: [
      {
        methodId: "essence-normal",
        goalEn: "Guarantee the Spirit prefix via a matching Essence.",
        goalFr: "Garantir le préfixe Esprit via une Essence correspondante.",
        risk: "low",
      },
      {
        methodId: "exalted",
        goalEn: "Add the Energy Shield prefix with a plain Exalted Orb.",
        goalFr: "Ajouter le préfixe Bouclier d'Énergie avec une Orbe Exaltée simple.",
        risk: "medium",
        alternativeEn: "If the open prefix fills with something unwanted instead, Annul it (ideally with Omen of Sinistral Annulment) and retry.",
        alternativeFr: "Si l'emplacement de préfixe libre se remplit d'autre chose, l'annuler (idéalement avec l'Augure d'Annulation Sénestre) et retenter.",
      },
    ],
  },
  {
    id: "strategy-ring-elemental-economic",
    baseId: "base-two-stone-ring",
    targetAffixIds: ["affix-ring-cold-res", "affix-ring-lightning-res"],
    tier: "economic",
    titleEn: "Dual Elemental Resistance Ring (economic)",
    titleFr: "Anneau à Double Résistance Élémentaire (économique)",
    summaryEn: "Both target mods are common suffixes on this base -- plain Chaos Orb spam is reasonably likely to land both without needing to guarantee either one.",
    summaryFr: "Les deux affixes visés sont des suffixes courants sur cette base -- un spam d'Orbe Chaotique simple a de bonnes chances de réunir les deux sans avoir à en garantir un.",
    overallRisk: "medium",
    confidence: "community",
    steps: [
      {
        methodId: "chaos",
        goalEn: "Re-roll the item's modifiers repeatedly until both Cold and Lightning Resistance appear together.",
        goalFr: "Relancer les affixes de l'objet à répétition jusqu'à ce que Résistance au Froid et à la Foudre apparaissent ensemble.",
        risk: "medium",
        alternativeEn: "If one resistance keeps appearing but not the other, guarantee the missing one with an Essence instead of continuing to spam blindly.",
        alternativeFr: "Si une résistance revient souvent mais pas l'autre, garantir celle qui manque avec une Essence plutôt que de continuer à spammer à l'aveugle.",
      },
    ],
  },
  {
    id: "strategy-crossbow-physical-balanced",
    baseId: "base-tempered-crossbow",
    targetAffixIds: ["affix-physical-damage", "affix-weapon-attack-speed"],
    tier: "balanced",
    titleEn: "Physical Damage + Attack Speed Crossbow (balanced)",
    titleFr: "Arbalète Dégâts Physiques + Vitesse d'Attaque (équilibré)",
    summaryEn: "Guarantee the prefix (flat Physical Damage) via Essence, then chase the suffix (Attack Speed) with a directional Exalted Orb.",
    summaryFr: "Garantir le préfixe (Dégâts Physiques fixes) via Essence, puis viser le suffixe (Vitesse d'Attaque) avec une Orbe Exaltée directionnelle.",
    overallRisk: "medium",
    confidence: "community",
    steps: [
      {
        methodId: "essence-normal",
        goalEn: "Guarantee added Physical Damage via a matching Essence on a Magic crossbow base.",
        goalFr: "Garantir les Dégâts Physiques ajoutés via une Essence correspondante sur une base d'arbalète Magique.",
        risk: "low",
      },
      {
        methodId: "exalted",
        omenIds: ["omen-dextral-exaltation"],
        goalEn: "Force the suffix slot with a directional Exalted Orb to add Attack Speed.",
        goalFr: "Forcer l'emplacement de suffixe avec une Orbe Exaltée directionnelle pour ajouter la Vitesse d'Attaque.",
        risk: "medium",
      },
    ],
  },
  {
    id: "strategy-quiver-bow-crit",
    baseId: "base-ornate-quiver",
    targetAffixIds: ["affix-quiver-bow-damage", "affix-quiver-crit"],
    tier: "god-roll",
    titleEn: "Bow Damage + Crit Chance Quiver, then Fracture (god roll)",
    titleFr: "Carquois Dégâts d'Arc + Critique, puis Fracture (god roll)",
    summaryEn:
      "Guarantee the rarer suffix (Critical Hit Chance) first, chase the common prefix (Bow Damage) with a plain Exalted Orb, then Fracture whichever mod rolled highest so the quiver is safe to keep upgrading later.",
    summaryFr:
      "Garantir d'abord le suffixe le plus rare (Critique), viser le préfixe courant (Dégâts d'Arc) avec une Orbe Exaltée simple, puis fracturer l'affixe le mieux roll pour pouvoir continuer à améliorer le carquois sans risque plus tard.",
    overallRisk: "high",
    confidence: "community",
    steps: [
      {
        methodId: "essence-normal",
        goalEn: "Guarantee Critical Hit Chance for Attacks via a matching Essence.",
        goalFr: "Garantir les Chances de Coup Critique pour les Attaques via une Essence correspondante.",
        risk: "low",
      },
      {
        methodId: "exalted",
        goalEn: "Add increased Damage with Bow Skills with a plain Exalted Orb.",
        goalFr: "Ajouter les Dégâts avec les Compétences d'Arc augmentés avec une Orbe Exaltée simple.",
        risk: "medium",
      },
      {
        methodId: "fracturing-orb",
        goalEn: "Fracture the best-rolled modifier so it's permanently safe before further gambling (e.g. chasing Added Fire Damage as a third mod).",
        goalFr: "Fracturer l'affixe le mieux roll pour qu'il soit définitivement à l'abri avant tout pari supplémentaire (par ex. viser les Dégâts de Feu ajoutés comme troisième affixe).",
        risk: "low",
        alternativeEn: "Skip if two mods are already enough for your build.",
        alternativeFr: "Sauter cette étape si deux affixes suffisent déjà pour votre build.",
      },
    ],
  },
  {
    id: "strategy-sword-crit-physical",
    baseId: "base-ornate-sword",
    targetAffixIds: ["affix-physical-damage", "affix-crit-chance"],
    tier: "balanced",
    titleEn: "Physical Damage + Critical Hit Sword (balanced)",
    titleFr: "Épée Dégâts Physiques + Critique (équilibré)",
    summaryEn: "Guarantee the prefix (flat Physical Damage) via Essence, then chase the suffix (Critical Hit Chance) with a directional Exalted Orb.",
    summaryFr: "Garantir le préfixe (Dégâts Physiques fixes) via Essence, puis viser le suffixe (Chances de Coup Critique) avec une Orbe Exaltée directionnelle.",
    overallRisk: "medium",
    confidence: "community",
    steps: [
      {
        methodId: "essence-normal",
        goalEn: "Guarantee added Physical Damage via a matching Essence on a Magic sword base.",
        goalFr: "Garantir les Dégâts Physiques ajoutés via une Essence correspondante sur une base d'épée Magique.",
        risk: "low",
      },
      {
        methodId: "exalted",
        omenIds: ["omen-dextral-exaltation"],
        goalEn: "Force the suffix slot with a directional Exalted Orb to add Critical Hit Chance.",
        goalFr: "Forcer l'emplacement de suffixe avec une Orbe Exaltée directionnelle pour ajouter les Chances de Coup Critique.",
        risk: "medium",
      },
    ],
  },
  {
    id: "strategy-mace-stun-armour-break",
    baseId: "base-forged-mace",
    targetAffixIds: ["affix-armour-break", "affix-stun-buildup"],
    tier: "economic",
    titleEn: "Armour Break + Stun Buildup Mace (economic)",
    titleFr: "Masse Brisure d'Armure + Étourdissement (économique)",
    summaryEn: "Both target mods are on the same side (prefix/suffix split) and reasonably common for this base -- plain Chaos Orb spam is a sound first approach before spending on an Essence.",
    summaryFr: "Les deux affixes visés sont sur des côtés différents (préfixe/suffixe) et relativement courants pour cette base -- un spam d'Orbe Chaotique simple est une bonne première approche avant de dépenser pour une Essence.",
    overallRisk: "medium",
    confidence: "community",
    steps: [
      {
        methodId: "chaos",
        goalEn: "Re-roll the item's modifiers repeatedly until both Armour Break and Stun Buildup appear together.",
        goalFr: "Relancer les affixes de l'objet à répétition jusqu'à ce que Brisure d'Armure et Étourdissement apparaissent ensemble.",
        risk: "medium",
        alternativeEn: "If one keeps appearing but not the other, guarantee the missing one with an Essence instead of continuing to spam blindly.",
        alternativeFr: "Si l'un revient souvent mais pas l'autre, garantir celui qui manque avec une Essence plutôt que de continuer à spammer à l'aveugle.",
      },
    ],
  }
);

export function strategiesForBase(baseId: string): Strategy[] {
  return STRATEGIES.filter((s) => s.baseId === baseId);
}

export function findStrategy(id: string): Strategy | undefined {
  return STRATEGIES.find((s) => s.id === id);
}
