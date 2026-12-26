import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  CANON_FOLDERS,
  buildIndex,
  excerptFrom,
  findRepoRoot,
  parseFrontmatter,
  walkMarkdown,
} from "../scripts/lore-parser.ts";

const repoRoot = findRepoRoot(path.resolve(__dirname, ".."));

describe("lore parser", () => {
  it("turns markdown links in excerpts into plain text", () => {
    expect(
      excerptFrom("Public portal: [https://nexus-chronicles.apps.grok.bot](https://nexus-chronicles.apps.grok.bot)"),
    ).toContain("Public portal: https://nexus-chronicles.apps.grok.bot");
    expect(excerptFrom("Public portal: [site](https://example.com)")).not.toContain("](");
  });

  it("parses frontmatter ids", () => {
    const parsed = parseFrontmatter("---\nid: demo-001\nstatus: tier-a-canon\n---\n# Title\n");
    expect(parsed.data.id).toBe("demo-001");
    expect(parsed.body).toContain("# Title");
  });

  it("indexes every canon folder", () => {
    const files = walkMarkdown(repoRoot);
    for (const folder of CANON_FOLDERS) {
      expect(files.some((file) => file.includes(`${path.sep}${folder}${path.sep}`))).toBe(
        true,
      );
    }
  });

  it("builds an index with unique ids and no broken cross-references", () => {
    const index = buildIndex(repoRoot);
    const ids = index.documents.map((doc) => doc.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(index.stats.documents).toBeGreaterThan(80);
    expect(index.documents.some((doc) => doc.id === "system-echo-axiom-v3-001")).toBe(
      true,
    );
    expect(index.documents.some((doc) => doc.id === "char-kuroh-prime-001")).toBe(true);
    expect(index.documents.some((doc) => doc.id === "char-riven-prime-001")).toBe(true);
    expect(index.stats.events).toBeGreaterThanOrEqual(12);
    expect(index.stats.redactions).toBeGreaterThanOrEqual(3);
  });

  it("locks Season 3 title as The Unwritten Testimony and names all twelve episodes", () => {
    const index = buildIndex(repoRoot);
    const season3 = index.documents.find((doc) => doc.id === "story-season-3-index-001");
    expect(season3?.status).toBe("tier-a-canon");
    expect(season3?.body).toContain("The Facts of You");
    expect(season3?.body).toContain("The Right to Remain");
    expect(season3?.body).toContain("Echo Wars");
    for (const title of [
      "The Facts of You",
      "The Voices Under Glass",
      "No Single Witness",
      "The Road Without an Owner",
      "Veyra Nul",
      "The Silent Bell",
      "Terms of Restitution",
      "The Ship That Remembered",
      "A Crown Without a Name",
      "The Expired Mandate",
      "The Survivable Account",
      "The Right to Remain",
    ]) {
      expect(season3?.body).toContain(title);
    }
    expect(season3?.body).not.toContain("Title pending ZIP merge");
  });

  it("enforces locked canon promotion for Echo/Axiom V3, Vael Crown, and Riven mystery", () => {
    const index = buildIndex(repoRoot);
    const v3 = index.documents.find((doc) => doc.id === "system-echo-axiom-v3-001");
    const v2 = index.documents.find((doc) => doc.id === "system-echo-axiom-v2-001");
    const riven = index.documents.find((doc) => doc.id === "char-riven-prime-001");
    const vaelProvisional = index.documents.find(
      (doc) => doc.id === "faction-vael-provisional-001",
    );
    const memo = index.documents.find((doc) => doc.id === "canon-decision-memo-001");
    expect(v3?.status).toBe("tier-1-canon");
    expect(v2?.status).toBe("superseded");
    expect(riven?.status).toBe("tier-a-canon");
    expect(riven?.body).toContain("intentional in-universe mystery");
    expect(vaelProvisional?.status).toBe("superseded");
    expect(memo?.status).toBe("governance");
  });

  it("excludes the repository integration audit from the public lore index", () => {
    const files = walkMarkdown(repoRoot);
    expect(files.some((file) => file.endsWith("REPOSITORY_INTEGRATION_AUDIT.md"))).toBe(
      false,
    );
    const index = buildIndex(repoRoot);
    expect(
      index.documents.some((doc) => doc.id === "audit-repository-integration-001"),
    ).toBe(false);
    expect(
      index.documents.some((doc) =>
        doc.searchText.includes("read-only inspection of github and gmail"),
      ),
    ).toBe(false);
  });

  it("excludes the repository reconciliation report from the public lore index", () => {
    const files = walkMarkdown(repoRoot);
    expect(
      files.some((file) => file.endsWith("REPOSITORY_RECONCILIATION_REPORT.md")),
    ).toBe(false);
    const index = buildIndex(repoRoot);
    expect(
      index.documents.some((doc) => doc.path === "governance/REPOSITORY_RECONCILIATION_REPORT.md"),
    ).toBe(false);
    expect(
      index.documents.some((doc) => doc.id === "canon-reconciliation-report-001"),
    ).toBe(false);
  });

  it("indexes the Season 1–2 arc designs and the saga continuity bridge", () => {
    const index = buildIndex(repoRoot);
    expect(index.documents.some((doc) => doc.id === "story-s1-arc-design-001")).toBe(
      true,
    );
    expect(index.documents.some((doc) => doc.id === "story-s2-arc-design-001")).toBe(
      true,
    );
    expect(index.documents.some((doc) => doc.id === "story-saga-bridge-001")).toBe(true);
  });

  it("indexes the Season 3 Episode 1 package as Pre-ZIP Integration", () => {
    const index = buildIndex(repoRoot);
    const ep01 = index.documents.find((doc) => doc.id === "story-s3-ep01-index-001");
    const screenplay = index.documents.find(
      (doc) => doc.id === "story-s3-ep01-screenplay-001",
    );
    expect(ep01?.status).toBe("pre-zip-integration");
    expect(screenplay?.status).toBe("pre-zip-integration");
    expect(screenplay?.body).toContain("THE FACTS OF YOU");
    expect(ep01?.refs).toContain("story-s3-ep01-screenplay-001");
  });
});
