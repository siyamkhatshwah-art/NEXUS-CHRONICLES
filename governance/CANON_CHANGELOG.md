---
id: canon-changelog-001
type: changelog
title: Canon Changelog
status: governance
canon_status: canon
version: 1.3.0
related_documents:
  - canon-policy-001
  - canon-hierarchy-001
  - canon-governance-001
  - canon-decision-memo-001
dependencies:
  - canon-policy-001
last_reviewed: 2026-12-27
---

# Canon Changelog

## Metadata

- Unique Document ID: `canon-changelog-001`
- Title: Canon Changelog
- Canon Status: `canon`
- Version: 1.3.0
- Related Documents: [[canon-policy-001]], [[canon-hierarchy-001]], [[canon-governance-001]], [[canon-decision-memo-001]]
- Dependencies: [[canon-policy-001]]
- Last Reviewed Date: 2026-12-27
- Change History: 2026-12-27 — recorded post-lock documentation reconciliation. 2026-12-26 — recorded owner canon lock ([[canon-decision-memo-001]]).

## 2026-12-27 — Post-lock documentation reconciliation

- Standardized remaining Season 3 Episode 1 draft terminology to **Vael Crown**. The superseded alias *Vael Provisional Government* remains only as historical provenance.
- Marked Season 1/2 arc designs, the saga continuity bridge, and the Season 3 Episode 1 package `canon_status: under-review` while retaining the historical `pre-zip-integration` website label. Detailed Pre-ZIP events stay provisional.
- Documented Kuroh's progression: Season 1 ceiling remains Perception / Bounded Expression; First Severance remains a separation technique; later Pre-ZIP Relational Expression labels stay under review.
- Marked `REPOSITORY_INTEGRATION_AUDIT.md` and `governance/REPOSITORY_RECONCILIATION_REPORT.md` superseded for current-state assessments while preserving their historical text.
- Softened Pre-ZIP Silent Bell *recurrent-anchor* claims so committed canon remains an Archive relic and unexplained warning.
- Corrected the Chapter 1 manga press-kit canon-lock line so the draft S1E1 screenplay is not presented as locked Tier 1 canon.

## 2026-12-26 — Owner Canon Lock (`canon-decision-memo-001`)

- Added [[canon-decision-memo-001]] recording the owner's locked canon decisions.
- **Saga structure locked:** 3-season Opening Trilogy (Season 1 *The Fracture*, Season 2 *The Constructed Crown*, Season 3 *The Unwritten Testimony*) inside a larger 6-season cosmological saga (Seasons 4–6 retained as unmapped later seasons in the bible and character dossiers). Marked earlier titles *"The False King"* (Season 2) and *"Echo Wars"* (Season 3) `superseded` / legacy across active docs.
- **Season 1 length locked at 12 episodes:** Reconciled `story/season-1/SEASON_1_MASTER_OUTLINE.md`, `story/season-1/SEASON_1_EPISODE_GUIDE.md`, and `story/season-1/README.md` to the 12-episode cour adapting the six core arcs. Archived the earlier 26-episode drafts at [[legacy-story-s1-master-outline-001]] and [[legacy-story-s1-episode-guide-001]].
- **Riven's Axiom:** Locked as an intentional in-universe mystery in [[char-riven-prime-001]], [[char-relationship-matrix-001]], and portal copy, removing placeholder wording without inventing an Axiom.
- **Vael Crown standardized:** Locked **Vael Crown** (`[[faction-vael-crown-001]]`) as the single canonical faction name across canon files, story bridge/Episode 1 docs, and the portal. Marked [[faction-vael-provisional-001]] (`Vael Provisional Government`) `superseded` as a separate faction title.
- **Echo/Axiom V3 promoted:** Promoted [[system-echo-axiom-v3-001]] to governing Tier 1 canon (`canon`), removing `under-review` / provisional flags; kept V1 (`[[system-echo-axiom-v1-001]]`) and V2 (`[[system-echo-axiom-v2-001]]`) `superseded`.
- **Tier 0 consistency & authority chain:** Reconciled `bible/ANCIENT_NEXUS_EMPIRE.md` so the Engine of Echoes predates Nexus as a wound in reality (archived earlier Engine-construction wording at [[legacy-bible-ancient-nexus-empire-001]]). Standardized the single 7-tier authority chain wording across `governance/CANON_HIERARCHY.md`, `governance/CANON_GOVERNANCE.md`, `factions/FACTION_INDEX.md`, and `chronology/CHRONOLOGY_INDEX.md`.
- **Validation updated:** Extended `scripts/validate-canon.mjs` to enforce the Canon Decision Memo, Echo/Axiom V3 promotion, Vael Crown standardization, Season 1 12-episode lock, Engine-wound consistency, and unified authority chain.

## 2026-12-25 — Governance and franchise consolidation

- Added the seven-file governance framework: [[canon-policy-001]], [[canon-hierarchy-001]], this changelog, [[continuity-rules-001]], [[retcon-policy-001]], [[document-status-policy-001]], and [[contributor-guidelines-001]].
- Unified the old **Tier A** label and the **Tier-0** label into the 7-tier hierarchy in [[canon-hierarchy-001]].
- Expanded [[bible-franchise-bible-001]] into the 13-section franchise index and added [[bible-cosmology-dependency-index-001]].
- Documented both Season 3 names: working roadmap title **The Unwritten Testimony** (`under-review`) and archived historical title **Echo Wars**.
- Reconciled the four early faction stubs with the four core modular factions in [[faction-index-001]]. Early stubs are `archived` historical concepts pending creator re-integration.
- Expanded every registered event to the 12-field schema with relative ordering only.
- Marked Echo/Axiom V1 `superseded` and V2 as superseded baseline preserved for reference. V3 now carries the 10-point ability specification and honest `under-review` status while Tier 0 restrictions already stated in the Bible remain binding.
- Added `scripts/validate-canon.mjs` and excluded `governance/REPOSITORY_RECONCILIATION_REPORT.md` from the public website lore index.
- Recorded the branch-to-main inventory in `governance/REPOSITORY_RECONCILIATION_REPORT.md` (repository only).

## 2026-12-25 — Season 3 roadmap titles restored

- Restored all twelve Season 3 episode titles from the master roadmap in `story/season-3/README.md` and `story/season-3/EPISODE_INDEX.md`.
- Titles only. No synopses were invented for episodes without a committed script package.
- Episode 1 remains the only completed script package, tagged Pre-ZIP Integration.

## 2026-12-25 — Season 3 Episode 1 package filed

- Added `story/season-3/ep01-the-facts-of-you/` with the treatment, scene outline, Draft 2 screenplay, and critical audit.
- Status: **Pre-ZIP Integration**. The package is not settled canon until Season 2/3 ZIP reconciliation.
- Season 3 index now points Episode 1 at [[story-s3-ep01-index-001]].

## 2026-12-25 — Repository canon reconciliation

Actor: continuity integration pass against `REPOSITORY_INTEGRATION_AUDIT.md` and `main` at `f9bdbb4`.

### Added

- `REPOSITORY_INTEGRATION_AUDIT.md` at repository root.
- `systems/ECHO_AND_AXIOM_SYSTEM_V3.md` (`system-echo-axiom-v3-001`): five activation requirements, five-stage progression, Tier-0 absolute restrictions.
- `events/` registry and verified core events.
- `archive/` with legacy drafts and provenance.
- `governance/CANON_GOVERNANCE.md` and this changelog.
- `experimental/README.md` marking the sandbox non-canonical.
- `story/season-1/`, `story/season-2/`, `story/season-3/` organization.
- Season 3 index **The Unwritten Testimony**, tagged `Roadmap-Aligned / Pending ZIP Merge`.
- `characters/KUROH_PRIME_DOSSIER.md` and `characters/RIVEN_PRIME_DOSSIER.md`.
- `factions/vael-provisional-government/` as a roadmap-aligned naming layer over repository **Vael Crown**.

### Reconciled live files (originals archived)

| Live path | Change |
|---|---|
| `bible/GLOSSARY.md` | Echo, Axiom, Rewrite Cycle, and Chronicler definitions aligned to V2/V3 and Great Rewrite Cycle. |
| `bible/FRANCHISE_BIBLE.md` | Working season plan updated to Seasons 1–3; six-season Echo Wars plan archived. |
| `bible/WORLD_HISTORY.md` | Era list aligned to modular chronology; Echo Wars retained only as archived historical naming. |
| `worlds/NEXUS_CORE.md` | Engine described as contradiction reconciliation, not an Axiom factory. |
| `worlds/KAIZOKU.md` | Dream-alteration claim bounded by V3 requirements and Narrative Debt. |
| `worlds/KYOKA.md` | Memory survival distinguished from resurrection of completed death. |
| `worlds/SHINRA.md` | Suffering-to-power claim bounded; not uncaused creation. |
| `worlds/VOID.md` | Void memory of erased realities no longer attributed solely to Chronicler rewrites. |
| `characters/KUROH.md` | Stub now points to the prime dossier; Engine-origin theory remains unconfirmed. |
| `characters/SAELITH.md` | Future-hearing claim replaced with causal-rhythm perception; prime dossier governs. |
| `characters/NYX.md` | Finite embodied witness; cannot replace the Engine. |
| `characters/ORION.md` | Dimensional navigation bounded by Horizon Cut debt. |
| `systems/ECHO_AND_AXIOM_SYSTEM.md` | Marked superseded V1; pointer to V2 and V3. |
| `systems/ECHO_CLASSES.md` | Sovereign Echoes cannot perform unrestricted reality manipulation. |
| `factions/ASTRAL_CHOIR.md` and three sibling stubs | Marked legacy/unindexed; not core factions. |
| `timelines/SEASON_ARCHITECTURE.md` | Working plan Seasons 1–3; Season 3 titled The Unwritten Testimony. |
| `timelines/MASTER_TIMELINE.md` | Aligned to modular era order. |
| `chronology/CHRONOLOGY_INDEX.md` | Authority chain locked to the governance chain. |
| `factions/FACTION_INDEX.md` | Authority chain locked; Vael naming note added. |
| `characters/RELATIONSHIP_MATRIX.md` | Riven entry added as pending; six-season arc retained with provenance note. |

### Not silently rewritten

- Six-season character arcs in prime dossiers remain, with a note that they predate the Seasons 1–3 working plan.
- Season 3 episode titles other than Episode 1 **The Facts of You** and Episode 12 **The Right to Remain** are not invented.
- Recognition Debt, expired Chronicler mandate, Orion's pre-Fracture vessel, and Silent Bell as recurrent-anchor detection remain flagged as roadmap threads pending ZIP merge.

### Mapping

`Tier A Canon` on foundational cosmology documents is treated as Tier-0 equivalent. See [[canon-hierarchy-001]].
