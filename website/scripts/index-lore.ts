import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildIndex, findRepoRoot } from "./lore-parser.ts";

const here = path.dirname(fileURLToPath(import.meta.url));
const websiteRoot = path.resolve(here, "..");
const outDir = path.join(websiteRoot, "src", "generated");
const outFile = path.join(outDir, "lore-index.json");

try {
  const repoRoot = findRepoRoot(websiteRoot);
  const index = buildIndex(repoRoot);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(outFile, `${JSON.stringify(index, null, 2)}\n`);
  console.log(
    `Indexed ${index.stats.documents} documents, ${index.stats.events} events, ${index.stats.redactions} redactions -> ${path.relative(websiteRoot, outFile)}`,
  );
} catch (error) {
  if (fs.existsSync(outFile)) {
    console.warn(
      `Repository Markdown was not available (${error instanceof Error ? error.message : error}). Using committed lore-index.json.`,
    );
  } else {
    throw error;
  }
}
