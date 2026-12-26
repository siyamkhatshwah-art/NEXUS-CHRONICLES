---
id: contributor-guidelines-001
type: governance
title: Contributor Guidelines
status: governance
canon_status: canon
version: 1.0.0
related_documents:
  - canon-policy-001
  - document-status-policy-001
  - continuity-rules-001
dependencies:
  - canon-hierarchy-001
last_reviewed: 2026-12-25
---

# Contributor Guidelines

## Metadata

- Unique Document ID: `contributor-guidelines-001`
- Title: Contributor Guidelines
- Canon Status: `canon`
- Version: 1.0.0
- Related Documents: [[canon-policy-001]], [[document-status-policy-001]], [[continuity-rules-001]]
- Dependencies: [[canon-hierarchy-001]]
- Last Reviewed Date: 2026-12-25
- Change History: 2026-12-25 — required metadata headers, ID conventions, and the PR validation checklist.

## Required frontmatter

Every canonical Markdown document needs:

```yaml
---
id: unique-document-id-001
type: bible | system | world | faction | character | event | story | timeline | governance | archive
title: Human title
status: historical website label
canon_status: draft | experimental | under-review | canon | superseded | archived
version: 1.0.0
related_documents:
  - other-id-001
dependencies:
  - higher-tier-id-001
last_reviewed: YYYY-MM-DD
---
```

Also record Title, Canon Status, Version, Related Documents, Dependencies, Last Reviewed Date, and Change History in the document body when the file is a governance, bible-index, faction-profile, event, or systems authority file.

## ID naming conventions

- Use lowercase kebab case and a stable numeric suffix: `event-fracture-001`.
- Prefix by domain: `bible-`, `system-`, `world-`, `faction-`, `char-`, `event-`, `story-`, `era-`, `canon-`, `timeline-`, `legacy-`.
- Never reuse an ID. Never change an ID to "clean up" a filename.
- Cross-references use wiki-style document IDs in double brackets, not bare filenames, when the target has an ID.

## PR validation checklist

Before a pull request is ready:

1. `npm run validate:canon` passes.
2. All seven `governance/` framework files exist.
3. Document IDs are unique.
4. Declared `canon_status` values are one of the six official statuses.
5. Superseded or archived files do not present themselves as active Tier 0 canon.
6. Internal wiki-style ID references resolve.
7. The public website lore index excludes `REPOSITORY_INTEGRATION_AUDIT.md`, `governance/REPOSITORY_RECONCILIATION_REPORT.md`, and other internal strategy or audit reports.
8. Canon changes are recorded in [[canon-changelog-001]].
9. No Tier 0 constitutional fact is silently rewritten.
10. Website copy does not invent lore missing from the repository.
