"use client";

// Small, original (non-game-art) glyphs representing the stat "families" a
// mod/method touches -- fire, cold, lightning, chaos, physical, life, etc.
// These are drawn from scratch as simple geometric shapes, not copies of
// GGG's own icon art, purely so the planner/guides read visually instead of
// as walls of text. Unknown tags render nothing rather than a generic blob.

const LABELS: Record<string, { en: string; fr: string }> = {
  fire: { en: "Fire", fr: "Feu" },
  "fire-res": { en: "Fire Resistance", fr: "Résistance au Feu" },
  cold: { en: "Cold", fr: "Froid" },
  "cold-res": { en: "Cold Resistance", fr: "Résistance au Froid" },
  lightning: { en: "Lightning", fr: "Foudre" },
  "lightning-res": { en: "Lightning Resistance", fr: "Résistance à la Foudre" },
  "chaos-damage": { en: "Chaos Damage", fr: "Dégâts Chaotiques" },
  "chaos-res": { en: "Chaos Resistance", fr: "Résistance Chaotique" },
  "elemental-res": { en: "Elemental Resistances", fr: "Résistances Élémentaires" },
  physical: { en: "Physical", fr: "Physique" },
  life: { en: "Life", fr: "Vie" },
  "life-regen": { en: "Life Regeneration", fr: "Régénération de Vie" },
  mana: { en: "Mana", fr: "Mana" },
  "mana-regen": { en: "Mana Regeneration", fr: "Régénération de Mana" },
  "energy-shield": { en: "Energy Shield", fr: "Bouclier d'Énergie" },
  armour: { en: "Armour", fr: "Armure" },
  "armour-break": { en: "Armour Break", fr: "Brisure d'Armure" },
  evasion: { en: "Evasion", fr: "Évasion" },
  spirit: { en: "Spirit", fr: "Esprit" },
  crit: { en: "Critical", fr: "Critique" },
  "attack-speed": { en: "Attack Speed", fr: "Vitesse d'Attaque" },
  "cast-speed": { en: "Cast Speed", fr: "Vitesse d'Incantation" },
  "spell-damage": { en: "Spell Damage", fr: "Dégâts de Sort" },
  accuracy: { en: "Accuracy", fr: "Précision" },
  "movement-speed": { en: "Movement Speed", fr: "Vitesse de Déplacement" },
  rarity: { en: "Rarity of Items Found", fr: "Rareté des Objets Trouvés" },
  attributes: { en: "Attributes", fr: "Caractéristiques" },
  flask: { en: "Flasks", fr: "Flasques" },
  charm: { en: "Charms", fr: "Charmes" },
  stun: { en: "Stun", fr: "Étourdissement" },
  block: { en: "Block", fr: "Blocage" },
  deflection: { en: "Deflection", fr: "Déviation" },
  thorns: { en: "Thorns", fr: "Épines" },
  leech: { en: "Leech", fr: "Vol" },
  "on-kill": { en: "On Kill", fr: "Sur mise à mort" },
  "bow-damage": { en: "Bow Skills", fr: "Compétences d'Arc" },
  "melee-skills": { en: "Melee Skills", fr: "Compétences de Mêlée" },
  "projectile-skills": { en: "Projectile Skills", fr: "Compétences à Projectiles" },
  "trap-skills": { en: "Trap Skills", fr: "Compétences de Piège" },
  "minion-skills": { en: "Minion Skills", fr: "Compétences d'Invocation" },
  "light-radius": { en: "Light Radius", fr: "Rayon de Lumière" },
};

export function elementLabel(tag: string, locale: "fr" | "en"): string {
  const entry = LABELS[tag];
  if (entry) return locale === "fr" ? entry.fr : entry.en;
  return tag;
}

export function hasElementIcon(tag: string): boolean {
  return tag in LABELS;
}

function Glyph({ tag }: { tag: string }) {
  switch (tag) {
    case "fire":
    case "fire-res":
      return (
        <path d="M8 1c1 2.5-.5 3.5-1.3 4.6C5.8 6.9 5 8 5 9.5A3 3 0 0 0 11 9.5c0-1.2-.5-1.9-1-2.5.2 1 0 1.8-.6 2.2.3-1.6-.4-2.8-1.4-4-.3 1-.9 1.4-1.6 1.1C7 5 7.6 3 8 1Z" fill="#e2572b" />
      );
    case "cold":
    case "cold-res":
      return (
        <g stroke="#5fc7e8" strokeWidth="1.1" strokeLinecap="round">
          <path d="M8 1.5v13M3 5l10 6M13 5 3 11" />
        </g>
      );
    case "lightning":
    case "lightning-res":
      return <path d="M9 1 4 8.5h3L6 15l6-7.5H9l2-6.5Z" fill="#e8d84a" />;
    case "chaos-damage":
    case "chaos-res":
      return (
        <g fill="#b06bd6">
          <circle cx="8" cy="6" r="3.1" />
          <circle cx="5.4" cy="12" r="1.6" />
          <circle cx="10.6" cy="12" r="1.6" />
        </g>
      );
    case "elemental-res":
      return (
        <g>
          <path d="M5 2c.6 1.4-.2 2-.8 2.6C3.7 5.1 3.2 5.8 3.2 6.7a1.8 1.8 0 0 0 3.6 0c0-.7-.3-1.1-.6-1.5.1.6 0 1-.4 1.3.2-1-.2-1.6-.8-2.3-.2.6-.5.8-.9.6C4.7 3.6 5 2.6 5 2Z" fill="#e2572b" />
          <path d="M9.3 9.8 7 13.2h1.7l-1 3.2 3-3.6H9l1.1-3Z" fill="#e8d84a" transform="translate(0 -3) scale(0.85)" />
          <g stroke="#5fc7e8" strokeWidth="1" strokeLinecap="round">
            <path d="M12.3 3.2v6.4M9.7 4.6l5.2 3.6M15 4.6l-5.3 3.6" />
          </g>
        </g>
      );
    case "physical":
      return <path d="M3 8a5 5 0 0 1 10 0 5 5 0 0 1-10 0Z" fill="none" stroke="#b9b2a2" strokeWidth="1.6" />;
    case "life":
    case "life-regen":
      return (
        <path
          d="M8 14S2 10.3 2 6.3C2 3.9 4 2.3 6.1 2.9 7.1 3.2 8 4 8 4s.9-.8 1.9-1.1C12 2.3 14 3.9 14 6.3 14 10.3 8 14 8 14Z"
          fill="#d1453a"
        />
      );
    case "mana":
    case "mana-regen":
      return <path d="M8 2c2.5 3.4 4 5.7 4 7.8a4 4 0 1 1-8 0C4 7.7 5.5 5.4 8 2Z" fill="#3f8de0" />;
    case "energy-shield":
      return (
        <polygon
          points="8,1.5 14,4.8 14,10.3 8,14.5 2,10.3 2,4.8"
          fill="none"
          stroke="#39c4d6"
          strokeWidth="1.4"
        />
      );
    case "armour":
    case "armour-break":
      return (
        <path
          d="M8 1.5 13 3.5v4C13 11 11 13.3 8 14.5 5 13.3 3 11 3 7.5v-4Z"
          fill={tag === "armour-break" ? "none" : "#9c7a44"}
          stroke="#9c7a44"
          strokeWidth="1.2"
        />
      );
    case "evasion":
    case "movement-speed":
      return (
        <g fill="none" stroke="#6bbf6b" strokeWidth="1.3" strokeLinecap="round">
          <path d="M2 10c2.5 0 3-5 6-5s3.5 5 6 5" />
          <path d="M3 13c2-0.3 2.5-3.5 5-3.5s3 3.2 5 3.5" />
        </g>
      );
    case "spirit":
      return <polygon points="8,1.5 11,8 8,14.5 5,8" fill="#3fb9a0" />;
    case "crit":
      return (
        <path
          d="m8 1 1.7 4.2L14 6l-3.4 2.7L11.6 13 8 10.5 4.4 13l1-4.3L2 6l4.3-.8Z"
          fill="#e8c23f"
        />
      );
    case "attack-speed":
    case "cast-speed":
      return (
        <g fill="none" stroke="#cf9a4a" strokeWidth="1.3">
          <circle cx="8" cy="8.5" r="5.6" />
          <path d="M8 5.2v3.3l2.4 1.6" strokeLinecap="round" />
        </g>
      );
    case "spell-damage":
      return <path d="M8 1.5 4 9h3l-1.5 5.5L12 7H9l1.3-5.5Z" fill="#8c6bd6" />;
    case "accuracy":
      return (
        <g fill="none" stroke="#c2572b" strokeWidth="1.2">
          <circle cx="8" cy="8" r="6" />
          <circle cx="8" cy="8" r="3" />
          <circle cx="8" cy="8" r="0.8" fill="#c2572b" stroke="none" />
        </g>
      );
    case "rarity":
      return <polygon points="8,1.5 13,6 10.5,14.5 5.5,14.5 3,6" fill="#d4a93a" />;
    case "attributes":
      return (
        <path
          d="M4 14c.3-3.5 1.5-5 4-5s3.7 1.5 4 5"
          fill="none"
          stroke="#b05e3e"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      );
    case "flask":
    case "charm":
      return (
        <path
          d="M6.5 1.5h3v3.2L11.5 9a3.5 3.5 0 0 1-7 0l2-4.3Z"
          fill="none"
          stroke="#4ab07a"
          strokeWidth="1.3"
        />
      );
    case "stun":
    case "deflection":
      return <path d="M9 1 4 8.5h3L6 15l6-7.5H9l2-6.5Z" fill="none" stroke="#d6a23f" strokeWidth="1.2" />;
    case "block":
      return (
        <path
          d="M8 1.5 13 3.5v4C13 11 11 13.3 8 14.5 5 13.3 3 11 3 7.5v-4Z"
          fill="none"
          stroke="#7a8ba6"
          strokeWidth="1.4"
        />
      );
    case "thorns":
      return <path d="M8 2v11M4 5l4-3 4 3M4 10l4 3 4-3" stroke="#8fae4a" strokeWidth="1.2" fill="none" strokeLinecap="round" />;
    case "leech":
    case "on-kill":
      return <path d="M8 1c2.5 3.4 4 5.7 4 7.8a4 4 0 1 1-8 0C4 6.7 5.5 4.4 8 1Z" fill="none" stroke="#d1453a" strokeWidth="1.3" />;
    case "bow-damage":
    case "projectile-skills":
      return <path d="M2 8c3-4 9-5 12-2M9 2l3 2-2 3" fill="none" stroke="#8fae4a" strokeWidth="1.2" strokeLinecap="round" />;
    case "melee-skills":
      return <path d="M3 13 11 5M9 2l3 1.2L13.2 6l-3-1.2Z" fill="none" stroke="#b9b2a2" strokeWidth="1.3" strokeLinecap="round" />;
    case "trap-skills":
      return <path d="M3 6h10M4 6v5a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V6" fill="none" stroke="#9c7a44" strokeWidth="1.2" />;
    case "minion-skills":
      return <circle cx="8" cy="8" r="4.3" fill="none" stroke="#6b5027" strokeWidth="1.3" />;
    case "light-radius":
      return (
        <g stroke="#e8d84a" strokeWidth="1" strokeLinecap="round">
          <circle cx="8" cy="8" r="2.4" fill="#e8d84a" stroke="none" />
          <path d="M8 1.5v2M8 12.5v2M1.5 8h2M12.5 8h2M3.3 3.3l1.4 1.4M11.3 11.3l1.4 1.4M3.3 12.7l1.4-1.4M11.3 4.7l1.4-1.4" />
        </g>
      );
    default:
      return null;
  }
}

export default function ElementIcon({ tag, size = 15 }: { tag: string; size?: number }) {
  const glyph = Glyph({ tag });
  if (!glyph) return null;
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" style={{ flex: "none" }} aria-hidden="true">
      {glyph}
    </svg>
  );
}
