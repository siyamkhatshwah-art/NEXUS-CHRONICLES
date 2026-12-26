export type ExperienceSceneId =
  | "liquid-wipe"
  | "silhouette"
  | "eyes-pedestal"
  | "channel"
  | "freefall"
  | "shatter-finale";

export type EchoRelicId = "hairline" | "causality" | "horizon";

export type EchoRelic = {
  id: EchoRelicId;
  name: string;
  bearer: string;
  axiom: string;
  debt: string;
  color: string;
  glow: string;
  caption: string;
};

export const ECHO_RELICS: readonly EchoRelic[] = [
  {
    id: "hairline",
    name: "42nd Brass Transit Plate",
    bearer: "Kuroh",
    axiom: "Hairline · First Severance",
    debt: "Sensory bleed and the left-knuckle Echo Scar",
    color: "#e8b95a",
    glow: "rgba(232, 185, 90, 0.55)",
    caption: "A seam is where someone refused to let a lie seal shut.",
  },
  {
    id: "causality",
    name: "Archive Tuning Fork",
    bearer: "Saelith",
    axiom: "Causality Song · Counterbeat",
    debt: "Every altered rhythm steals a sound from memory",
    color: "#e04f3e",
    glow: "rgba(224, 79, 62, 0.55)",
    caption: "This consequence has not yet resolved.",
  },
  {
    id: "horizon",
    name: "Pre-Fracture Compass",
    bearer: "Orion",
    axiom: "Horizon Cut",
    debt: "Every opened road removes a safeguard",
    color: "#3fa69c",
    glow: "rgba(63, 166, 156, 0.55)",
    caption: "A denied road remains a road if you bear its cost.",
  },
] as const;

export const SCENE_ORDER: readonly ExperienceSceneId[] = [
  "liquid-wipe",
  "silhouette",
  "eyes-pedestal",
  "channel",
  "freefall",
  "shatter-finale",
] as const;

export type SceneMeta = {
  id: ExperienceSceneId;
  step: number;
  label: string;
  cursorPrompt: string;
  hint: string;
};

export const SCENE_META: Record<ExperienceSceneId, SceneMeta> = {
  "liquid-wipe": {
    id: "liquid-wipe",
    step: 1,
    label: "I · The Liquid Veil",
    cursorPrompt: "HOLD & DRAG",
    hint: "Drag across the crimson veil to tear through the rewritten record",
  },
  silhouette: {
    id: "silhouette",
    step: 2,
    label: "II · The Seam Witness",
    cursorPrompt: "WATCH",
    hint: "The Archive curtain parts",
  },
  "eyes-pedestal": {
    id: "eyes-pedestal",
    step: 3,
    label: "III · Three Echoes",
    cursorPrompt: "CHOOSE ECHO",
    hint: "Choose a relic from the pedestal (or press 1, 2, 3)",
  },
  channel: {
    id: "channel",
    step: 4,
    label: "IV · Claim & Seal",
    cursorPrompt: "HOLD TO SEAL",
    hint: "Hold down (or hold Space) to pour the Echo into the Archive vessel",
  },
  freefall: {
    id: "freefall",
    step: 5,
    label: "V · Narrative Debt",
    cursorPrompt: "HOLD",
    hint: "Hold down (or hold Space) to shatter the official edition",
  },
  "shatter-finale": {
    id: "shatter-finale",
    step: 6,
    label: "VI · The Unwritten Door",
    cursorPrompt: "ENTER",
    hint: "The Narrative Throne remains vacant",
  },
};

export function getRelic(id: EchoRelicId): EchoRelic {
  return ECHO_RELICS.find((item) => item.id === id) ?? ECHO_RELICS[0];
}

export function nextScene(current: ExperienceSceneId): ExperienceSceneId {
  const index = SCENE_ORDER.indexOf(current);
  if (index === -1 || index >= SCENE_ORDER.length - 1) return "shatter-finale";
  return SCENE_ORDER[index + 1];
}

export function computeWipeRatio(clearedCells: number, totalCells: number): number {
  if (totalCells <= 0) return 0;
  return Math.max(0, Math.min(1, clearedCells / totalCells));
}

export const WIPE_COMPLETION_THRESHOLD = 0.42;
export const CHANNEL_FILL_DURATION_MS = 2000;
export const FREEFALL_HOLD_DURATION_MS = 900;
