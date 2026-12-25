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

export function seasonThreeEpisodes(): SagaEpisode[] {
  return Array.from({ length: 12 }, (_, index) => {
    const number = index + 1;
    if (number === 1) {
      return {
        number,
        title: "The Facts of You",
        synopsis:
          "When only the facts survive—without warmth, consent, or official recognition—what makes a life or a bond still real?",
      };
    }
    if (number === 12) {
      return {
        number,
        title: "The Right to Remain",
        synopsis:
          "Season 3 finale. Intermediate episode titles remain untitled until creator packages are merged.",
      };
    }
    return {
      number,
      title: "Title pending ZIP merge",
      synopsis:
        "Roadmap-Aligned / Pending ZIP Merge. No intermediate Season 3 title has been invented.",
      pending: true,
    };
  });
}
