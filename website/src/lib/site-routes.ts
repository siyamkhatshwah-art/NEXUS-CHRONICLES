export const SITE_ORIGIN = "https://siyamkhatshwah-art.github.io/NEXUS-CHRONICLES";
export const SITE_NAME = "NEXUS CHRONICLES";
export const DEFAULT_TITLE = "NEXUS CHRONICLES — Official Franchise Portal";
export const DEFAULT_DESCRIPTION =
  "NEXUS CHRONICLES official franchise portal. If reality can be rewritten, who has the right to decide which version survives?";
export const DEFAULT_OG_DESCRIPTION =
  "A three-season anime saga of rewritten history, unpaid debts, and the right to remain.";
export const OG_IMAGE = `${SITE_ORIGIN}/media/hero-poster.jpg`;

export type RouteMeta = {
  path: string;
  title: string;
  description: string;
  robots?: string;
};

export const STATIC_ROUTE_META: RouteMeta[] = [
  {
    path: "/",
    title: DEFAULT_TITLE,
    description: DEFAULT_OG_DESCRIPTION,
  },
  {
    path: "/overture",
    title: "Interactive Overture — NEXUS CHRONICLES",
    description: "Strike the Silent Bell and enter the Interactive Overture for NEXUS CHRONICLES.",
  },
  {
    path: "/experience",
    title: "The Nexus Chronicles Experience",
    description: "Tear the crimson veil and walk the graphic-novel experience for NEXUS CHRONICLES.",
  },
  {
    path: "/characters",
    title: "Cast — NEXUS CHRONICLES",
    description: "Meet Kuroh, Saelith, Orion, Nyx, Veyra Nul, the Modern Chronicler, and Riven.",
  },
  {
    path: "/worlds",
    title: "Worlds and Factions — NEXUS CHRONICLES",
    description: "Enter the fractured realms, Archive Ascendant, Vael Crown, and the Witness Collective.",
  },
  {
    path: "/timeline",
    title: "Chronology — NEXUS CHRONICLES",
    description: "Follow the six-era chronology of NEXUS CHRONICLES, from the first archivists to the current narrative.",
  },
  {
    path: "/systems",
    title: "Echo and Axiom — NEXUS CHRONICLES",
    description: "Read the governing Echo and Axiom power system: Claim, Anchor, Witness, Boundary, and Debt.",
  },
  {
    path: "/archive",
    title: "Archive — NEXUS CHRONICLES",
    description: "Search the public continuity archive for NEXUS CHRONICLES.",
  },
  {
    path: "/story",
    title: "Story — NEXUS CHRONICLES",
    description: "Explore the Opening Trilogy: The Fracture, The Constructed Crown, and The Unwritten Testimony.",
  },
  {
    path: "/story/s3-ep01",
    title: "Season 3 Episode 1: The Facts of You — NEXUS CHRONICLES",
    description:
      "When only the facts survive, what makes a life or a bond still real? Read Season 3, Episode 1 of NEXUS CHRONICLES.",
  },
  {
    path: "/trailers",
    title: "Trailers — NEXUS CHRONICLES",
    description: "Watch the Engine of Echoes trailer and the Season 3 premiere teaser.",
  },
  {
    path: "/chapter-0",
    title: "Chapter 0: The Facts of You — NEXUS CHRONICLES",
    description:
      "Four ink-and-gold panels from the premiere cold open. Rain ticks. Then every sound is excised.",
  },
  {
    path: "/press",
    title: "Press Kit — NEXUS CHRONICLES",
    description: "Download the NEXUS CHRONICLES pitch deck, scripts, teaser reel, and development schedule.",
  },
  {
    path: "/login",
    title: "Witness Pass — NEXUS CHRONICLES",
    description: "A local Witness Pass for the NEXUS CHRONICLES portal. Nothing on the public site is locked.",
    robots: "noindex, follow",
  },
  {
    path: "/witness-pass",
    title: "Witness Pass — NEXUS CHRONICLES",
    description: "A local Witness Pass for the NEXUS CHRONICLES portal. Nothing on the public site is locked.",
    robots: "noindex, follow",
  },
];

export function normalizePath(pathname: string): string {
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed === "" ? "/" : trimmed;
}

export function canonicalUrl(path: string): string {
  const normalized = normalizePath(path);
  return normalized === "/" ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${normalized}`;
}

export function resolveRouteMeta(pathname: string, extras: RouteMeta[] = []): RouteMeta {
  const path = normalizePath(pathname);
  const catalog = [...STATIC_ROUTE_META, ...extras];
  const match = catalog.find((route) => route.path === path);
  if (match) return match;
  if (path.startsWith("/characters/")) {
    return {
      path,
      title: "Cast dossier — NEXUS CHRONICLES",
      description: "A public character dossier from NEXUS CHRONICLES.",
    };
  }
  if (path.startsWith("/archive/")) {
    return {
      path,
      title: "Archive record — NEXUS CHRONICLES",
      description: "A public continuity record from the NEXUS CHRONICLES archive.",
    };
  }
  return {
    path,
    title: "Record missing — NEXUS CHRONICLES",
    description: "The portal has no entry for that address.",
    robots: "noindex, follow",
  };
}

export function pageHtmlPaths(routePath: string): string[] {
  const path = normalizePath(routePath);
  if (path === "/") return ["index.html"];
  const relative = path.replace(/^\//, "");
  return [`${relative}.html`, `${relative}/index.html`];
}
