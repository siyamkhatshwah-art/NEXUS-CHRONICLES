import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  canonicalUrl,
  OG_IMAGE,
  pageHtmlPaths,
  STATIC_ROUTE_META,
  type RouteMeta,
} from "../src/lib/site-routes.ts";

const here = path.dirname(fileURLToPath(import.meta.url));
const websiteRoot = path.resolve(here, "..");
const distDir = path.join(websiteRoot, "dist");
const indexFile = path.join(distDir, "index.html");
const loreFile = path.join(websiteRoot, "src", "generated", "lore-index.json");

type LoreIndex = {
  documents: Array<{ id: string; title: string; excerpt: string }>;
};

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function replaceTag(html: string, pattern: RegExp, replacement: string): string {
  if (!pattern.test(html)) {
    throw new Error(`Missing expected tag for ${pattern}`);
  }
  return html.replace(pattern, replacement);
}

function applyMeta(html: string, meta: RouteMeta): string {
  const url = canonicalUrl(meta.path);
  const title = escapeHtml(meta.title);
  const description = escapeHtml(meta.description);
  const robots = escapeHtml(meta.robots ?? "index, follow");
  let next = html;
  next = replaceTag(next, /<title>[^<]*<\/title>/, `<title>${title}</title>`);
  next = replaceTag(
    next,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${description}" />`,
  );
  next = replaceTag(
    next,
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/>/,
    `<meta name="robots" content="${robots}" />`,
  );
  next = replaceTag(
    next,
    /<link rel="canonical" href="[^"]*" \/>/,
    `<link rel="canonical" href="${url}" />`,
  );
  next = replaceTag(
    next,
    /<meta property="og:title" content="[^"]*" \/>/,
    `<meta property="og:title" content="${title}" />`,
  );
  next = replaceTag(
    next,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${description}" />`,
  );
  next = replaceTag(
    next,
    /<meta property="og:url" content="[^"]*" \/>/,
    `<meta property="og:url" content="${url}" />`,
  );
  next = replaceTag(
    next,
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
  );
  next = replaceTag(
    next,
    /<meta name="twitter:title" content="[^"]*" \/>/,
    `<meta name="twitter:title" content="${title}" />`,
  );
  next = replaceTag(
    next,
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${description}" />`,
  );
  next = replaceTag(
    next,
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
  );
  if (next.includes('name="twitter:url"')) {
    next = replaceTag(
      next,
      /<meta name="twitter:url" content="[^"]*" \/>/,
      `<meta name="twitter:url" content="${url}" />`,
    );
  } else {
    next = next.replace(
      '<meta name="twitter:card" content="summary_large_image" />',
      `<meta name="twitter:card" content="summary_large_image" />\n    <meta name="twitter:url" content="${url}" />`,
    );
  }
  return next;
}

function writeRoute(html: string, routePath: string) {
  for (const relative of pageHtmlPaths(routePath)) {
    const target = path.join(distDir, relative);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, html);
  }
}

if (!fs.existsSync(indexFile)) {
  throw new Error("dist/index.html is missing. Run vite build first.");
}

const source = fs.readFileSync(indexFile, "utf8");
if (!source.includes('content="6zV08bO8dge_EktboyFz4Y4kmX8Ung7KmncsDAY0jcY"')) {
  throw new Error("Google site verification meta tag is missing from the built HTML.");
}

const extras: RouteMeta[] = [];
if (fs.existsSync(loreFile)) {
  const lore = JSON.parse(fs.readFileSync(loreFile, "utf8")) as LoreIndex;
  for (const doc of lore.documents) {
    extras.push({
      path: `/archive/${doc.id}`,
      title: `${doc.title} — NEXUS CHRONICLES`,
      description: doc.excerpt || "A public continuity record from the NEXUS CHRONICLES archive.",
    });
    if (doc.id.startsWith("char-") && doc.id.endsWith("-prime-001")) {
      extras.push({
        path: `/characters/${doc.id}`,
        title: `${doc.title.replace(/:\s*Prime Dossier$/i, "").replace(/\s+Prime Dossier$/i, "")} — NEXUS CHRONICLES`,
        description: `Public dossier for ${doc.title} in NEXUS CHRONICLES.`,
      });
    }
  }
}

const routes = [...STATIC_ROUTE_META, ...extras];
for (const route of routes) {
  writeRoute(applyMeta(source, route), route.path);
}

fs.writeFileSync(path.join(distDir, "404.html"), source);
fs.writeFileSync(path.join(distDir, ".nojekyll"), "");
console.log(`Emitted ${routes.length} GitHub Pages route documents plus 404.html`);
