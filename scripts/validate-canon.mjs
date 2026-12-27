#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const VALID_STATUSES = new Set([
  "draft",
  "experimental",
  "under-review",
  "canon",
  "superseded",
  "archived",
]);
const REQUIRED_GOVERNANCE = [
  "governance/CANON_POLICY.md",
  "governance/CANON_HIERARCHY.md",
  "governance/CANON_CHANGELOG.md",
  "governance/CANON_DECISION_MEMO.md",
  "governance/CONTINUITY_RULES.md",
  "governance/RETCON_POLICY.md",
  "governance/DOCUMENT_STATUS_POLICY.md",
  "governance/CONTRIBUTOR_GUIDELINES.md",
];
const CANONICAL_AUTHORITY_CHAIN =
  "Tier 0 Bible → Tier 1 Systems → Tier 2 Worlds/Factions → Tier 3 Characters → Tier 4 Chronology/Events → Tier 5 Story → Tier 6 Presentation";
const AUTHORITY_CHAIN_FILES = [
  "governance/CANON_HIERARCHY.md",
  "governance/CANON_GOVERNANCE.md",
  "factions/FACTION_INDEX.md",
  "chronology/CHRONOLOGY_INDEX.md",
];
const PUBLIC_EXCLUSIONS = [
  "REPOSITORY_INTEGRATION_AUDIT.md",
  "governance/REPOSITORY_RECONCILIATION_REPORT.md",
];
const SKIP_DIRS = new Set([".git", "node_modules", "website", "dist"]);

const errors = [];

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".")) continue;
    const abs = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue;
      walk(abs, files);
    } else if (entry.isFile() && entry.name.endsWith(".md")) {
      files.push(abs);
    }
  }
  return files;
}

function parseFrontmatter(raw) {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!match) return { data: {}, body: raw };
  const data = {};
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

function rel(abs) {
  return path.relative(repoRoot, abs).split(path.sep).join("/");
}

for (const file of REQUIRED_GOVERNANCE) {
  if (!fs.existsSync(path.join(repoRoot, file))) {
    errors.push(`Missing required governance file: ${file}`);
  }
}

const markdown = walk(repoRoot);
const ids = new Map();
const docs = [];

for (const abs of markdown) {
  const raw = fs.readFileSync(abs, "utf8");
  const { data, body } = parseFrontmatter(raw);
  const relative = rel(abs);
  docs.push({ abs, relative, data, body, raw });
  if (!data.id) continue;
  if (ids.has(data.id)) {
    errors.push(`Duplicate id ${data.id} in ${ids.get(data.id)} and ${relative}`);
  } else {
    ids.set(data.id, relative);
  }
  if (data.canon_status && !VALID_STATUSES.has(data.canon_status)) {
    errors.push(
      `Invalid canon_status "${data.canon_status}" in ${relative}. Expected one of: ${[...VALID_STATUSES].join(", ")}`,
    );
  }
}

for (const doc of docs) {
  const status = doc.data.canon_status || "";
  const historical = doc.data.status || "";
  const claimsTier0 =
    /tier-0-canon|tier 0 canon|tier-0 canon/i.test(`${historical}\n${doc.body}`) &&
    !/not active tier 0|not silently promoted to settled tier 0/i.test(doc.body);
  const superseded =
    status === "superseded" ||
    status === "archived" ||
    historical === "superseded" ||
    historical === "legacy-unindexed" ||
    doc.relative.startsWith("archive/legacy-drafts/");

  if (superseded && claimsTier0 && status !== "canon") {
    errors.push(
      `Superseded or archived document masquerades as active Tier 0 canon: ${doc.relative}`,
    );
  }
  if (
    (doc.relative === "systems/ECHO_AND_AXIOM_SYSTEM.md" ||
      doc.relative === "systems/ECHO_AND_AXIOM_SYSTEM_V2.md") &&
    status !== "superseded"
  ) {
    errors.push(`${doc.relative} must declare canon_status: superseded`);
  }
  if (doc.relative === "systems/ECHO_AND_AXIOM_SYSTEM_V3.md" && status !== "canon") {
    errors.push(`${doc.relative} must declare canon_status: canon (promoted Tier 1 canon)`);
  }
  if (doc.relative === "factions/vael-crown/README.md" && status !== "canon") {
    errors.push(`${doc.relative} must declare canon_status: canon`);
  }
  if (
    doc.relative === "factions/vael-provisional-government/README.md" &&
    status !== "superseded"
  ) {
    errors.push(`${doc.relative} must declare canon_status: superseded`);
  }
  if (doc.relative === "timelines/SEASON_ARCHITECTURE.md" && status !== "canon") {
    errors.push(`${doc.relative} must declare canon_status: canon`);
  }
  if (
    AUTHORITY_CHAIN_FILES.includes(doc.relative) &&
    !doc.body.includes(CANONICAL_AUTHORITY_CHAIN)
  ) {
    errors.push(
      `${doc.relative} must state the canonical authority chain: ${CANONICAL_AUTHORITY_CHAIN}`,
    );
  }
  if (
    doc.relative === "bible/ANCIENT_NEXUS_EMPIRE.md" &&
    /Engine of Echoes was constructed/i.test(doc.body)
  ) {
    errors.push(`${doc.relative} contradicts Tier 0 canon by claiming the Engine was constructed`);
  }
  if (
    (doc.relative === "story/season-1/SEASON_1_MASTER_OUTLINE.md" ||
      doc.relative === "story/season-1/SEASON_1_EPISODE_GUIDE.md") &&
    /Episodes 23-26|Episode 26:/i.test(doc.body)
  ) {
    errors.push(`${doc.relative} still contains superseded 26-episode Season 1 numbering`);
  }
  if (doc.relative.startsWith("story/")) {
    for (const line of doc.body.split("\n")) {
      if (
        /Vael Provisional Government/i.test(line) &&
        !/superseded/i.test(line)
      ) {
        errors.push(
          `${doc.relative} still uses superseded faction name "Vael Provisional Government" as a current faction; use Vael Crown`,
        );
      }
    }
  }
  if (
    doc.relative === "REPOSITORY_INTEGRATION_AUDIT.md" &&
    !/SUPERSEDED FOR CURRENT-STATE ASSESSMENTS/i.test(doc.body)
  ) {
    errors.push(
      "REPOSITORY_INTEGRATION_AUDIT.md must be marked superseded for current-state assessments",
    );
  }
}

const wikiRef = /\[\[([^\]]+)\]\]/g;
const mdLink = /\[[^\]]*\]\(([^)]+)\)/g;

for (const doc of docs) {
  for (const match of doc.raw.matchAll(wikiRef)) {
    const id = match[1].trim();
    if (!ids.has(id)) {
      errors.push(`Broken wiki reference [[${id}]] in ${doc.relative}`);
    }
  }
  for (const match of doc.raw.matchAll(mdLink)) {
    const href = match[1].trim();
    if (!href || href.startsWith("http") || href.startsWith("#") || href.startsWith("mailto:")) {
      continue;
    }
    const target = href.split("#")[0];
    if (!target.endsWith(".md")) continue;
    const resolved = target.startsWith("/")
      ? path.join(repoRoot, target)
      : path.resolve(path.dirname(doc.abs), target);
    if (!fs.existsSync(resolved)) {
      errors.push(`Broken markdown link ${href} in ${doc.relative}`);
    }
  }
}

const loreIndexPath = path.join(repoRoot, "website/src/generated/lore-index.json");
if (!fs.existsSync(loreIndexPath)) {
  errors.push("Public lore index is missing. Run the website indexer before validate:canon.");
} else {
  const index = JSON.parse(fs.readFileSync(loreIndexPath, "utf8"));
  const paths = new Set((index.documents || []).map((doc) => doc.path));
  const search = (index.documents || [])
    .map((doc) => `${doc.path}\n${doc.searchText || ""}`)
    .join("\n")
    .toLowerCase();

  for (const excluded of PUBLIC_EXCLUSIONS) {
    if (paths.has(excluded)) {
      errors.push(`Public website lore index includes excluded file: ${excluded}`);
    }
  }
  if (search.includes("repository integration audit") && paths.has("REPOSITORY_INTEGRATION_AUDIT.md")) {
    errors.push("Public website lore index exposes the repository integration audit.");
  }
  for (const doc of index.documents || []) {
    const name = path.basename(doc.path).toUpperCase();
    if (
      name.includes("RECONCILIATION_REPORT") ||
      name.includes("INTEGRATION_AUDIT") ||
      (name.includes("STRATEGY") && !doc.path.startsWith("story/"))
    ) {
      errors.push(`Public website lore index includes internal report: ${doc.path}`);
    }
  }
}

if (errors.length) {
  console.error(`Canon validation failed with ${errors.length} error(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(
  `Canon validation passed: ${ids.size} unique IDs, ${REQUIRED_GOVERNANCE.length} governance files, public exclusions intact.`,
);
