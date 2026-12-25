import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildIndex, findRepoRoot } from "./lore-parser.ts";

const here = path.dirname(fileURLToPath(import.meta.url));
const websiteRoot = path.resolve(here, "..");
const repoRoot = findRepoRoot(websiteRoot);
const index = buildIndex(repoRoot);
const outDir = path.join(websiteRoot, "src", "generated");
fs.mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, "lore-index.json");
fs.writeFileSync(outFile, `${JSON.stringify(index, null, 2)}\n`);
console.log(
  `Indexed ${index.stats.documents} documents, ${index.stats.events} events, ${index.stats.redactions} redactions -> ${path.relative(websiteRoot, outFile)}`,
);
