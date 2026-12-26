import indexJson from "../generated/lore-index.json";
import type { LoreDocument, LoreIndex } from "./types";

export const lore = indexJson as LoreIndex;

export const FEATURED_CHARACTER_IDS = [
  "char-kuroh-prime-001",
  "char-saelith-prime-001",
  "char-orion-prime-001",
  "char-nyx-prime-001",
  "char-veyra-nul-prime-001",
  "char-chronicler-prime-001",
  "char-riven-prime-001",
] as const;

export const CORE_FACTION_IDS = [
  "faction-archive-001",
  "faction-vael-crown-001",
  "faction-witness-001",
  "faction-red-margin-001",
] as const;

export const WORLD_IDS = [
  "world-nexus-core-001",
  "world-shinra-001",
  "world-kyoka-001",
  "world-kaizoku-001",
  "world-void-001",
  "world-cities-001",
] as const;

export const ERA_ORDER = [
  "era-pre-archive-001",
  "era-first-archivists-001",
  "era-ancient-nexus-001",
  "era-archive-ascendant-001",
  "era-fracture-001",
  "era-current-narrative-001",
] as const;

const byId = new Map(lore.documents.map((doc) => [doc.id, doc]));

export function getDoc(id: string): LoreDocument | undefined {
  return byId.get(id);
}

export function docsIn(folder: string): LoreDocument[] {
  return lore.documents.filter((doc) => doc.folder === folder);
}

export function searchDocs(query: string, folder?: string): LoreDocument[] {
  const q = query.trim().toLowerCase();
  return lore.documents.filter((doc) => {
    if (folder && folder !== "all" && doc.folder !== folder) return false;
    if (!q) return true;
    return doc.searchText.includes(q);
  });
}

export function statusLabel(status: string): string {
  const labels: Record<string, string> = {
    "tier-0-canon": "Tier 0",
    "tier-1-canon": "Tier 1 — Systems Canon",
    "tier-a-canon": "Tier A / Tier 0 equivalent",
    "roadmap-aligned-pending": "Roadmap-Aligned / Pending ZIP Merge",
    "pre-zip-integration": "Pre-ZIP Integration",
    superseded: "Superseded",
    "legacy-unindexed": "Legacy / unindexed",
    experimental: "Experimental / non-canon",
    governance: "Governance",
    presentation: "Presentation",
    unspecified: "Unspecified",
  };
  return labels[status] ?? status;
}

export function displayTitle(doc: LoreDocument): string {
  return doc.title.replace(/`/g, "");
}

export function publicName(doc: LoreDocument): string {
  return displayTitle(doc)
    .replace(/:\s*Prime Dossier$/i, "")
    .replace(/\s+[—-]\s+Prime Dossier$/i, "")
    .replace(/\s+Prime Dossier$/i, "")
    .trim();
}
