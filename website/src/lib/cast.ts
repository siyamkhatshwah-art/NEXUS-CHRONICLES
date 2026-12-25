export type CastProfile = {
  id: string;
  role: string;
  alignment: "lead" | "antagonist" | "catalyst";
  ability: string;
  debt: string;
};

export const CAST: CastProfile[] = [
  {
    id: "char-kuroh-prime-001",
    role: "Protagonist",
    alignment: "lead",
    ability: "Hairline and First Severance",
    debt: "Sensory bleed and the left-knuckle Echo Scar",
  },
  {
    id: "char-saelith-prime-001",
    role: "Deuteragonist",
    alignment: "lead",
    ability: "Causality Song",
    debt: "Auditory loss, culminating in Recognition Debt",
  },
  {
    id: "char-orion-prime-001",
    role: "Navigator",
    alignment: "lead",
    ability: "Horizon Cut",
    debt: "Every opened route removes a safeguard",
  },
  {
    id: "char-nyx-prime-001",
    role: "Embodied reality witness",
    alignment: "lead",
    ability: "Living Reality",
    debt: "Injury to Nyx becomes geographic or historical damage",
  },
  {
    id: "char-veyra-nul-prime-001",
    role: "Margin Catalyst",
    alignment: "catalyst",
    ability: "Omission",
    debt: "Every protective omission removes her from a record or memory",
  },
  {
    id: "char-chronicler-prime-001",
    role: "Institutional Antagonist",
    alignment: "antagonist",
    ability: "Editorial Continuity",
    debt: "Every edited continuity produces rejected alternatives",
  },
  {
    id: "char-riven-prime-001",
    role: "Abdicated Monarch",
    alignment: "antagonist",
    ability: "No confirmed Axiom in prior repository canon",
    debt: "Constructed legitimacy collects its cost from the excluded",
  },
];

export function castProfile(id: string): CastProfile | undefined {
  return CAST.find((entry) => entry.id === id);
}
