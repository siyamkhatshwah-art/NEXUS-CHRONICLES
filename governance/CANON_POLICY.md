---
id: canon-policy-001
type: governance
title: Canon Policy
status: governance
canon_status: canon
version: 1.0.0
related_documents:
  - canon-hierarchy-001
  - canon-changelog-001
  - continuity-rules-001
  - retcon-policy-001
  - document-status-policy-001
  - contributor-guidelines-001
dependencies:
  - bible-franchise-bible-001
  - system-echo-axiom-v3-001
last_reviewed: 2026-12-25
---

# Canon Policy

## Metadata

- Unique Document ID: `canon-policy-001`
- Title: Canon Policy
- Canon Status: `canon`
- Version: 1.0.0
- Related Documents: [[canon-hierarchy-001]], [[canon-changelog-001]], [[continuity-rules-001]], [[retcon-policy-001]], [[document-status-policy-001]], [[contributor-guidelines-001]]
- Dependencies: [[bible-franchise-bible-001]], [[system-echo-axiom-v3-001]]
- Last Reviewed Date: 2026-12-25
- Change History: 2026-12-25 — first consolidated policy for PR #1.

## Purpose

This policy states how Nexus Chronicles decides what is true in the repository, who may change it, and how lower layers must behave.

## Authority

Repository Markdown is the single source of truth. The website, pitch copy, and promotional media are presentation. They may summarize canon. They may not invent or override it.

The locked hierarchy is defined in [[canon-hierarchy-001]]. The earlier label **Tier A Canon** and the later label **Tier-0** are unified there. Foundational cosmology documents previously marked Tier A remain constitutional unless a reviewed change says otherwise.

## What counts as canon

A document is active canon only when:

1. It has a unique document ID.
2. Its `canon_status` is `canon`, or it is a foundational document whose historical `tier-0-canon` / `tier-a-canon` label maps to `canon`.
3. It does not contradict a higher tier.
4. The change is recorded in [[canon-changelog-001]].

Under [[canon-decision-memo-001]] (26 December 2026), **Echo/Axiom V3** (`[[system-echo-axiom-v3-001]]`), **Vael Crown** (`[[faction-vael-crown-001]]`), the **3-season Opening Trilogy inside the 6-season cosmological saga** (`[[timeline-season-architecture-001]]`), the **12-episode Season 1 cour**, and **Riven's unconfirmed Axiom as an intentional in-universe mystery** are locked canon. Unwritten Season 3 Episodes 2–12 and unmapped Seasons 4–6 stay honestly marked until written and approved.

## Change control

- No silent rewrites. Superseded text is preserved under `archive/`.
- Tier 0–3 revisions and any retcon require the creator-approval gate in [[retcon-policy-001]].
- `experimental/` cannot override canon.
- Internal audits and reconciliation reports stay in the repository and stay out of the public website lore index.

## Binding constitutional facts

These facts are not optional flavor:

- The Narrative Throne remains vacant.
- The Modern Chronicler is not the lawful Seventh Chronicler.
- The Fracture is not a Rewrite.
- Completed death remains completed.
- Narrative Debt cannot be eliminated.
- Kuroh is not automatically the Last Reader.
- Veyra Nul cannot reclaim a role by invalidating present lives.
