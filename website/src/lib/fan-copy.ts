const PRODUCTION_LINE =
  /(ZIP|f9bdbb4|REPOSITORY_INTEGRATION|repository canon only|Website presentation must badge|Roadmap-Aligned|under-review|roadmap-aligned|Repository integration note|prior repository canon|Legacy draft|Original stub|Original contradictory wording|Original ambiguous wording|Original unbounded wording|Superseded earlier roadmap alias)/i;

const HIDDEN_TABLE_FIELDS = /^(ID|EVENT_ID|CANON_STATUS)$/i;

const SKIP_HEADING =
  /^(canon status|provenance|roadmap-derived|still pending|repository integration|prestige positioning|superseded \/ legacy|superseded faction)/i;

export function toFanMarkdown(source: string): string {
  const lines = source.split("\n");
  const kept: string[] = [];
  let skipping = false;

  for (const line of lines) {
    const heading = line.match(/^#{1,3}\s+(.*)$/);
    if (heading) {
      skipping = SKIP_HEADING.test(heading[1].replace(/[*_`]/g, "").trim());
      if (skipping) continue;
    }
    if (skipping) continue;
    if (line.startsWith(">") && PRODUCTION_LINE.test(line)) continue;
    if (PRODUCTION_LINE.test(line)) continue;
    if (line.startsWith("|")) {
      const first = line
        .replace(/^\|/, "")
        .split("|")[0]
        ?.replace(/`/g, "")
        .trim();
      if (first && HIDDEN_TABLE_FIELDS.test(first)) continue;
    }
    kept.push(line);
  }

  return kept.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}

export function fanPlainText(source: string): string {
  return toFanMarkdown(source)
    .replace(/\*\*/g, "")
    .replace(/\*/g, "")
    .replace(/`/g, "");
}
