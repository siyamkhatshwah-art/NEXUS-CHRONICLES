import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getDoc, publicName } from "../lib/lore";
import {
  canonicalUrl,
  DEFAULT_OG_DESCRIPTION,
  OG_IMAGE,
  resolveRouteMeta,
} from "../lib/site-routes";

function upsertMeta(selector: string, attributes: Record<string, string>) {
  let node = document.head.querySelector(selector);
  if (!node) {
    node = document.createElement(selector.startsWith("link") ? "link" : "meta");
    document.head.appendChild(node);
  }
  for (const [key, value] of Object.entries(attributes)) {
    node.setAttribute(key, value);
  }
}

export function RouteMeta() {
  const location = useLocation();

  useEffect(() => {
    const extras = [];
    const characterId = location.pathname.match(/^\/characters\/([^/]+)\/?$/)?.[1];
    const archiveId = location.pathname.match(/^\/archive\/([^/]+)\/?$/)?.[1];
    if (characterId) {
      const doc = getDoc(characterId);
      if (doc) {
        extras.push({
          path: `/characters/${characterId}`,
          title: `${publicName(doc)} — NEXUS CHRONICLES`,
          description: `${publicName(doc)} in the public cast of NEXUS CHRONICLES.`,
        });
      }
    }
    if (archiveId) {
      const doc = getDoc(archiveId);
      if (doc) {
        extras.push({
          path: `/archive/${archiveId}`,
          title: `${doc.title} — NEXUS CHRONICLES`,
          description: doc.excerpt || "A public continuity record from the NEXUS CHRONICLES archive.",
        });
      }
    }

    const meta = resolveRouteMeta(location.pathname, extras);
    const url = canonicalUrl(meta.path);
    const description = meta.description || DEFAULT_OG_DESCRIPTION;
    document.title = meta.title;
    upsertMeta('meta[name="description"]', { name: "description", content: description });
    upsertMeta('meta[name="robots"]', {
      name: "robots",
      content: meta.robots ?? "index, follow",
    });
    upsertMeta('link[rel="canonical"]', { rel: "canonical", href: url });
    upsertMeta('meta[property="og:title"]', { property: "og:title", content: meta.title });
    upsertMeta('meta[property="og:description"]', {
      property: "og:description",
      content: description,
    });
    upsertMeta('meta[property="og:url"]', { property: "og:url", content: url });
    upsertMeta('meta[property="og:image"]', { property: "og:image", content: OG_IMAGE });
    upsertMeta('meta[name="twitter:title"]', { name: "twitter:title", content: meta.title });
    upsertMeta('meta[name="twitter:description"]', {
      name: "twitter:description",
      content: description,
    });
    upsertMeta('meta[name="twitter:url"]', { name: "twitter:url", content: url });
  }, [location.pathname]);

  return null;
}
