import fs from "node:fs";
import path from "node:path";

export const PUBLIC_INDEX_EXCLUSIONS = [
  "REPOSITORY_INTEGRATION_AUDIT.md",
  "governance/REPOSITORY_RECONCILIATION_REPORT.md",
] as const;

export function isExcludedFromPublicIndex(relPath: string): boolean {
  const normalized = relPath.split(path.sep).join("/");
  if ((PUBLIC_INDEX_EXCLUSIONS as readonly string[]).includes(normalized)) {
    return true;
  }
  const base = normalized.split("/").pop() ?? normalized;
  if (/RECONCILIATION_REPORT/i.test(base) || /INTEGRATION_AUDIT/i.test(base)) {
    return true;
  }
  if (/STRATEGY/i.test(base) && !normalized.startsWith("story/")) {
    return true;
  }
  return false;
}

export const CANON_FOLDERS = [
  "bible",
  "systems",
  "worlds",
  "factions",
  "characters",
  "chronology",
  "events",
  "story",
  "timelines",
  "governance",
  "archive",
  "experimental",
] as const;

export type Redaction = {
  id: string;
  provenance: string;
  body: string;
};

export type LoreDocument = {
  id: string;
  path: string;
  folder: string;
  title: string;
  type: string;
  status: string;
  era: string | null;
  eraId: string | null;
  body: string;
  excerpt: string;
  searchText: string;
  refs: string[];
  redactions: Redaction[];
};

export type LoreIndex = {
  generatedAt: string;
  sourceRoot: string;
  stats: {
    documents: number;
    characters: number;
    worlds: number;
    factions: number;
    events: number;
    eras: number;
    redactions: number;
  };
  documents: LoreDocument[];
};

const FRONTMATTER = /^---\n([\s\S]*?)\n---\n?/;
const WIKI_REF = /\[\[([^\]]+)\]\]/g;
const REDACTION =
  /:::redaction\s+id="([^"]+)"\s+provenance="([^"]+)"\s*\n([\s\S]*?)\n:::/g;

export function parseFrontmatter(raw: string): {
  data: Record<string, string>;
  body: string;
} {
  const match = raw.match(FRONTMATTER);
  if (!match) {
    return { data: {}, body: raw };
  }
  const data: Record<string, string> = {};
  for (const line of match[1].split("\n")) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const value = line.slice(idx + 1).trim();
    if (key && value && !value.startsWith("-") && !line.startsWith(" ")) {
      data[key] = value.replace(/^["']|["']$/g, "");
    }
  }
  return { data, body: raw.slice(match[0].length) };
}

export function extractTitle(body: string, fallback: string): string {
  const heading = body.match(/^#\s+(.+)$/m);
  return heading ? heading[1].trim() : fallback;
}

export function extractRefs(text: string): string[] {
  const refs = new Set<string>();
  for (const match of text.matchAll(WIKI_REF)) {
    refs.add(match[1].trim());
  }
  return [...refs];
}

export function extractRedactions(text: string): Redaction[] {
  const redactions: Redaction[] = [];
  for (const match of text.matchAll(REDACTION)) {
    redactions.push({
      id: match[1],
      provenance: match[2],
      body: match[3].trim(),
    });
  }
  return redactions;
}

export function excerptFrom(body: string, length = 220): string {
  const withoutTitle = body.replace(/^#\s+.+$/m, "");
  const plain = withoutTitle
    .replace(REDACTION, " ")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1")
    .replace(WIKI_REF, "$1")
    .replace(/[#>*_`|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return plain.length > length ? `${plain.slice(0, length).trim()}…` : plain;
}

export function parseMarkdownFile(
  absPath: string,
  repoRoot: string,
): LoreDocument {
  const raw = fs.readFileSync(absPath, "utf8");
  const rel = path.relative(repoRoot, absPath).split(path.sep).join("/");
  const { data, body } = parseFrontmatter(raw);
  const folder = rel.includes("/") ? rel.split("/")[0] : "root";
  const title = extractTitle(body, path.basename(rel, ".md"));
  const redactions = extractRedactions(raw);
  const refs = extractRefs(raw);
  const id = data.id;
  if (!id) {
    throw new Error(`Missing id in ${rel}`);
  }
  return {
    id,
    path: rel,
    folder,
    title,
    type: data.type ?? "document",
    status: data.status ?? "unspecified",
    era: data.era ?? null,
    eraId: data.era_id ?? null,
    body,
    excerpt: excerptFrom(body),
    searchText: `${title}\n${rel}\n${id}\n${body}`.toLowerCase(),
    refs,
    redactions,
  };
}

export function walkMarkdown(repoRoot: string): string[] {
  const files: string[] = [];

  const visit = (dir: string) => {
    if (!fs.existsSync(dir)) return;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name.startsWith(".")) continue;
      if (entry.name === "website" || entry.name === "node_modules") continue;
      const abs = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (dir === repoRoot && !(CANON_FOLDERS as readonly string[]).includes(entry.name)) {
          continue;
        }
        visit(abs);
      } else if (entry.isFile() && entry.name.endsWith(".md")) {
        const rel = path.relative(repoRoot, abs).split(path.sep).join("/");
        if (!isExcludedFromPublicIndex(rel)) files.push(abs);
      }
    }
  };

  for (const folder of CANON_FOLDERS) {
    visit(path.join(repoRoot, folder));
  }

  // The integration audit stays in the repository root for continuity work,
  // but it is operational account material and is excluded from the public index.
  for (const name of ["README.md"]) {
    const abs = path.join(repoRoot, name);
    if (fs.existsSync(abs)) files.push(abs);
  }

  return [...new Set(files)].sort();
}

export function buildIndex(repoRoot: string): LoreIndex {
  const documents = walkMarkdown(repoRoot).map((file) =>
    parseMarkdownFile(file, repoRoot),
  );
  const ids = new Map<string, string>();
  for (const doc of documents) {
    const prior = ids.get(doc.id);
    if (prior) {
      throw new Error(`Duplicate id ${doc.id} in ${prior} and ${doc.path}`);
    }
    ids.set(doc.id, doc.path);
  }

  const broken: string[] = [];
  for (const doc of documents) {
    for (const ref of doc.refs) {
      if (!ids.has(ref)) broken.push(`${doc.path} -> ${ref}`);
    }
  }
  if (broken.length) {
    throw new Error(`Broken cross-references:\n${broken.join("\n")}`);
  }

  const redactionIds = new Set<string>();
  for (const doc of documents) {
    for (const redaction of doc.redactions) {
      if (redactionIds.has(redaction.id)) {
        throw new Error(`Duplicate redaction id ${redaction.id}`);
      }
      redactionIds.add(redaction.id);
    }
  }

  return {
    generatedAt: new Date().toISOString(),
    sourceRoot: repoRoot,
    stats: {
      documents: documents.length,
      characters: documents.filter((d) => d.folder === "characters").length,
      worlds: documents.filter((d) => d.folder === "worlds").length,
      factions: documents.filter(
        (d) => d.folder === "factions" && d.type === "faction",
      ).length,
      events: documents.filter((d) => d.type === "event").length,
      eras: documents.filter((d) => d.type === "era-index").length,
      redactions: redactionIds.size,
    },
    documents,
  };
}

export function findRepoRoot(start: string): string {
  let current = start;
  for (let i = 0; i < 6; i += 1) {
    if (fs.existsSync(path.join(current, "bible")) && fs.existsSync(path.join(current, "systems"))) {
      return current;
    }
    const parent = path.dirname(current);
    if (parent === current) break;
    current = parent;
  }
  throw new Error(`Could not find repository root from ${start}`);
}
