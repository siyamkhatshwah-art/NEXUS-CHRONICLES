import { getDoc } from "./lore";

export type SagaEpisode = {
  number: number;
  title: string;
  synopsis: string;
  pending?: boolean;
};

const EPISODE_HEADING =
  /^#### Episode (\d+):\s+\*"([^"]+)"\*(.*)$/gm;

export function parseEpisodes(body: string): SagaEpisode[] {
  const matches = [...body.matchAll(EPISODE_HEADING)];
  return matches.map((match, index) => {
    const start = match.index ?? 0;
    const end = matches[index + 1]?.index ?? body.length;
    const block = body.slice(start, end);
    const synopsis =
      block.match(/- \*\*Hook \/ Synopsis:\*\*\s+(.+)/)?.[1]?.trim() ?? "";
    return {
      number: Number(match[1]),
      title: match[2],
      synopsis,
    };
  });
}

export function seasonOneEpisodes(): SagaEpisode[] {
  return parseEpisodes(getDoc("story-s1-arc-design-001")?.body ?? "");
}

export function seasonTwoEpisodes(): SagaEpisode[] {
  return parseEpisodes(getDoc("story-s2-arc-design-001")?.body ?? "");
}

export const SEASON_THREE_TITLES = [
  "The Facts of You",
  "The Voices Under Glass",
  "No Single Witness",
  "The Road Without an Owner",
  "Veyra Nul",
  "The Silent Bell",
  "Terms of Restitution",
  "The Ship That Remembered",
  "A Crown Without a Name",
  "The Expired Mandate",
  "The Survivable Account",
  "The Right to Remain",
] as const;

export function seasonThreeEpisodes(): SagaEpisode[] {
  return SEASON_THREE_TITLES.map((title, index) => ({
    number: index + 1,
    title,
    synopsis:
      index === 0
        ? "When only the facts survive—without warmth, consent, or official recognition—what makes a life or a bond still real?"
        : "",
    pending: index !== 0,
  }));
}
