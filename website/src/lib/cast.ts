export type CastProfile = {
  id: string;
  shortName: string;
  role: string;
  alignment: "lead" | "antagonist" | "catalyst";
  ability: string;
  debt: string;
  epithet: string;
};

export const CAST: CastProfile[] = [
  {
    id: "char-kuroh-prime-001",
    shortName: "Kuroh",
    role: "Protagonist",
    alignment: "lead",
    ability: "Hairline and First Severance",
    debt: "Sensory bleed and the left-knuckle Echo Scar",
    epithet: "A correction that learned to object.",
  },
  {
    id: "char-saelith-prime-001",
    shortName: "Saelith",
    role: "Deuteragonist",
    alignment: "lead",
    ability: "Causality Song",
    debt: "Auditory loss, culminating in Recognition Debt",
    epithet: "Every consequence has a rhythm, but no rhythm owns the choice that follows.",
  },
  {
    id: "char-orion-prime-001",
    shortName: "Orion",
    role: "Navigator",
    alignment: "lead",
    ability: "Horizon Cut",
    debt: "Every opened route removes a safeguard",
    epithet: "A denied road remains a road if someone accepts what protection its boundary provided.",
  },
  {
    id: "char-nyx-prime-001",
    shortName: "Nyx",
    role: "Embodied reality witness",
    alignment: "lead",
    ability: "Living Reality",
    debt: "Injury to Nyx becomes geographic or historical damage",
    epithet: "Reality survives through relationships and choices.",
  },
  {
    id: "char-veyra-nul-prime-001",
    shortName: "Veyra Nul",
    role: "Margin Catalyst",
    alignment: "catalyst",
    ability: "Omission",
    debt: "Every protective omission removes her from a record or memory",
    epithet: "You kept the facts of her, Kuroh. Now ask who kept the facts of you.",
  },
  {
    id: "char-chronicler-prime-001",
    shortName: "The Modern Chronicler",
    role: "Institutional Antagonist",
    alignment: "antagonist",
    ability: "Editorial Continuity",
    debt: "Every edited continuity produces rejected alternatives",
    epithet: "The Chronicler cannot create truth.",
  },
  {
    id: "char-riven-prime-001",
    shortName: "Riven",
    role: "Abdicated Monarch",
    alignment: "antagonist",
    ability: "No confirmed Axiom in prior repository canon",
    debt: "Constructed legitimacy collects its cost from the excluded",
    epithet: "Legitimacy may be constructed if it prevents larger civil collapse.",
  },
];

export function castProfile(id: string): CastProfile | undefined {
  return CAST.find((entry) => entry.id === id);
}
