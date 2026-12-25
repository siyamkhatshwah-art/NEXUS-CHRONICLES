---
id: readme-001
type: repository-index
status: governance
---

# NEXUS CHRONICLES

Worlds collide. Truth dies. Legends are born.

**If reality can be rewritten, who has the right to decide which version survives?**

## Franchise vision

Nexus Chronicles is an original anime / science-fantasy franchise about fractured realms, Echo and Axiom claims, Narrative Debt, and a continuity intelligence that edits history in the name of survival.

The work spans:

- a multi-season story
- a constitutional cosmology
- character dossiers with independent goals
- a modular chronology and event registry
- an interactive lore portal that reads this repository as the single source of truth

## Locked canon hierarchy

**Tier 0 Constitutional → Tier 1 Systems → Tier 2 Worlds/Factions → Tier 3 Characters → Tier 4 Chronology/Events → Tier 5 Narrative → Tier 6 Presentation**

Lower layers may apply higher layers. They may not redefine them.

The old **Tier A** label and the **Tier-0** label are unified in [[canon-hierarchy-001]]. See also [[canon-policy-001]].

## Directory map

| Path | Role |
|---|---|
| `bible/` | Tier-0 / Tier A cosmology, Archive law, glossary, franchise bible |
| `systems/` | Echo and Axiom frameworks. **V3** is governing. V2 remains supporting. V1 is superseded. |
| `worlds/` | Realms and Nexus Core |
| `factions/` | Core factions and index |
| `characters/` | Prime dossiers, relationship matrix, stubs that point to dossiers |
| `chronology/` | Six modular eras |
| `events/` | Event registry with unique IDs |
| `story/` | Season 1 canon outlines; Season 2–3 roadmap-aligned indexes pending ZIP merge |
| `timelines/` | Working season architecture and master timeline |
| `governance/` | Canon policy, hierarchy, continuity, retcon, status, contributor rules, and changelog |
| `archive/` | Superseded drafts with provenance |
| `experimental/` | Non-canonical sandbox |
| `website/` | Lore portal that indexes Markdown at build time |
| `timelines/` | Working chronology presentation |

## Governance rules

1. Record canon changes in `governance/CANON_CHANGELOG.md`.
2. Preserve contradictory historical drafts under `archive/legacy-drafts/`.
3. The Narrative Throne remains vacant.
4. The Modern Chronicler is not the lawful Seventh Chronicler.
5. Completed death remains completed.
6. No creation from nothing, no unrestricted reality manipulation, no automatic truth, no elimination of Narrative Debt.
7. Roadmap-aligned material pending creator ZIP merge is labelled as such and is not settled story canon.
8. `experimental/` cannot override canon.
9. The website must read repository Markdown. It must not keep a second, hand-copied lore bible inside UI components.

## Power framework

Governing writeup: [[system-echo-axiom-v3-001]] (`under-review` / roadmap-aligned pending creator lock).

Activation requires **Claim, Anchor, Witness, Boundary, and Debt**.

Progression runs **Perception → Bounded Expression → Relational Expression → Domain → Stewardship**.

## Story status

- Season 1, **The Fracture**: committed outline and episode guide.
- Season 2, **The False King**: title and placement exist; full outline pending ZIP merge.
- Season 3, **The Unwritten Testimony**: 12-episode index, Episode 1 **The Facts of You** through Episode 12 **The Right to Remain**, tagged **Roadmap-Aligned / Pending ZIP Merge**.

The earlier six-season plan that named Season 3 **Echo Wars** is preserved in `archive/legacy-drafts/`.

## Website

`website/` is a cinematic archival portal. At build time it parses this repository's Markdown, including IDs, canon status, search text, and controlled redactions.
