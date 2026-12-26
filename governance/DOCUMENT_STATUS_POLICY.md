---
id: document-status-policy-001
type: governance
title: Document Status Policy
status: governance
canon_status: canon
version: 1.0.0
related_documents:
  - canon-policy-001
  - contributor-guidelines-001
dependencies:
  - canon-hierarchy-001
last_reviewed: 2026-12-25
---

# Document Status Policy

## Metadata

- Unique Document ID: `document-status-policy-001`
- Title: Document Status Policy
- Canon Status: `canon`
- Version: 1.0.0
- Related Documents: [[canon-policy-001]], [[contributor-guidelines-001]]
- Dependencies: [[canon-hierarchy-001]]
- Last Reviewed Date: 2026-12-25
- Change History: 2026-12-25 — defined the six official `canon_status` values.

## Official status values

Every consolidated document declares `canon_status` using exactly one of these six values:

| Value | Meaning |
|---|---|
| `draft` | Incomplete working text. Not authority. |
| `experimental` | Sandbox material. Cannot override canon. |
| `under-review` | Proposed or roadmap-aligned material awaiting creator lock or ZIP merge. |
| `canon` | Active governing canon at its tier. |
| `superseded` | Replaced by a later governing document. Preserved for reference. |
| `archived` | Historical provenance. Not active authority. |

## Legacy frontmatter mapping

Older files still carry historical `status` labels used by the website. Those labels map as follows and do not create extra official statuses:

| Historical `status` | Maps to `canon_status` |
|---|---|
| `tier-0-canon`, `tier-a-canon`, `governance` | `canon` |
| `roadmap-aligned-pending`, `pre-zip-integration` | `under-review` |
| `superseded`, `legacy-unindexed` | `superseded` or `archived` |
| `experimental` | `experimental` |

New or newly consolidated files must include `canon_status`. The validator rejects any declared `canon_status` outside the six official values.

## Promotion and demotion

- `draft` or `under-review` becomes `canon` only through the rules in [[canon-policy-001]] and, for Tier 0–3, [[retcon-policy-001]].
- A replaced document becomes `superseded` and must name its successor.
- Archived early factions and legacy drafts use `archived`.
