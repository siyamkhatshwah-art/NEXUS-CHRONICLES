import { describe, expect, it } from "vitest";
import {
  canonicalUrl,
  pageHtmlPaths,
  resolveRouteMeta,
  SITE_ORIGIN,
} from "../src/lib/site-routes";

describe("site routes", () => {
  it("builds canonical GitHub Pages URLs", () => {
    expect(canonicalUrl("/")).toBe(`${SITE_ORIGIN}/`);
    expect(canonicalUrl("/chapter-0")).toBe(`${SITE_ORIGIN}/chapter-0`);
    expect(canonicalUrl("/story/s3-ep01/")).toBe(`${SITE_ORIGIN}/story/s3-ep01`);
  });

  it("emits extensionless and trailing-slash HTML paths", () => {
    expect(pageHtmlPaths("/experience")).toEqual(["experience.html", "experience/index.html"]);
    expect(pageHtmlPaths("/story/s3-ep01")).toEqual([
      "story/s3-ep01.html",
      "story/s3-ep01/index.html",
    ]);
  });

  it("keeps login routes out of the index", () => {
    expect(resolveRouteMeta("/login").robots).toBe("noindex, follow");
    expect(resolveRouteMeta("/chapter-0").title).toContain("Chapter 0");
  });
});
