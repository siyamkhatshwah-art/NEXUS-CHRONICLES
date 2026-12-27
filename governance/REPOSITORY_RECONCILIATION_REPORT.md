---
id: canon-reconciliation-report-001
type: governance
title: Repository Reconciliation Report
status: governance
canon_status: under-review
version: 1.0.0
related_documents:
  - canon-changelog-001
  - canon-policy-001
dependencies:
  - canon-hierarchy-001
last_reviewed: 2026-12-25
---

# Repository Reconciliation Report

> **SUPERSEDED FOR CURRENT-STATE ASSESSMENTS (27 December 2026).** This 25 December 2026 reconciliation report records the PR #1 consolidation pass. Later owner locks in [[canon-decision-memo-001]] promoted Echo/Axiom V3 to governing Tier 1 canon, standardized **Vael Crown**, and resolved the earlier dual Vael naming. Use the decision memo and [[canon-changelog-001]] for current-state assessments. The historical findings below are preserved with provenance.

**Repository only.** This report is excluded from the public website lore index, like `REPOSITORY_INTEGRATION_AUDIT.md`.

## Scope

- Base: `main` at `f9bdbb4e05cb6a055153785c6ae2883be660b46b`
- Head: `cursor/canon-reconciliation-website-349d`, including the governance consolidation pass
- Compared with `git diff --stat main...HEAD` plus the consolidation working tree
- Merge check: `git merge-tree --write-tree main HEAD` completed with exit code 0. GitHub reports PR #1 as mergeable / clean against `main`.

## Files unique to main

These paths exist on `main` and were moved on this branch. They are not deleted without replacement.

- `story/SEASON_1_EPISODE_GUIDE.md` → `story/season-1/SEASON_1_EPISODE_GUIDE.md`
- `story/SEASON_1_MASTER_OUTLINE.md` → `story/season-1/SEASON_1_MASTER_OUTLINE.md`

No other `main` files are absent from this branch.

## Files unique to PR #1

- `REPOSITORY_INTEGRATION_AUDIT.md`
- `archive/README.md`
- `archive/legacy-drafts/INDEX.md`
- `archive/legacy-drafts/bible__FRANCHISE_BIBLE.md`
- `archive/legacy-drafts/bible__GLOSSARY.md`
- `archive/legacy-drafts/bible__WORLD_HISTORY.md`
- `archive/legacy-drafts/characters__KUROH.md`
- `archive/legacy-drafts/characters__NYX.md`
- `archive/legacy-drafts/characters__ORION.md`
- `archive/legacy-drafts/characters__SAELITH.md`
- `archive/legacy-drafts/factions__ASTRAL_CHOIR.md`
- `archive/legacy-drafts/factions__CRIMSON_COVENANT.md`
- `archive/legacy-drafts/factions__FREEBORN_ARMADA.md`
- `archive/legacy-drafts/factions__VOIDBORN.md`
- `archive/legacy-drafts/systems__ECHO_AND_AXIOM_SYSTEM.md`
- `archive/legacy-drafts/systems__ECHO_CLASSES.md`
- `archive/legacy-drafts/timelines__MASTER_TIMELINE.md`
- `archive/legacy-drafts/timelines__SEASON_ARCHITECTURE.md`
- `archive/legacy-drafts/worlds__KAIZOKU.md`
- `archive/legacy-drafts/worlds__KYOKA.md`
- `archive/legacy-drafts/worlds__NEXUS_CORE.md`
- `archive/legacy-drafts/worlds__SHINRA.md`
- `archive/legacy-drafts/worlds__VOID.md`
- `bible/COSMOLOGY_DEPENDENCY_INDEX.md`
- `characters/KUROH_PRIME_DOSSIER.md`
- `characters/RIVEN_PRIME_DOSSIER.md`
- `events/CORE_EVENTS.md`
- `events/EVENT_INDEX.md`
- `events/event-engine-wound-001.md`
- `events/event-first-archivists-discovery-001.md`
- `events/event-first-rewrite-001.md`
- `events/event-fracture-001.md`
- `events/event-kuroh-agency-001.md`
- `events/event-lost-vote-001.md`
- `events/event-modern-chronicler-protocol-001.md`
- `events/event-omitted-district-001.md`
- `events/event-s1-train-contradiction-001.md`
- `events/event-silent-bell-001.md`
- `events/event-vacant-throne-doctrine-001.md`
- `events/event-veyra-discarded-001.md`
- `experimental/README.md`
- `factions/vael-provisional-government/README.md`
- `factions/vael-provisional-government/ideology.md`
- `governance/CANON_CHANGELOG.md`
- `governance/CANON_GOVERNANCE.md`
- `governance/CANON_HIERARCHY.md`
- `governance/CANON_POLICY.md`
- `governance/CONTINUITY_RULES.md`
- `governance/CONTRIBUTOR_GUIDELINES.md`
- `governance/DOCUMENT_STATUS_POLICY.md`
- `governance/REPOSITORY_RECONCILIATION_REPORT.md`
- `governance/RETCON_POLICY.md`
- `package.json`
- `scripts/validate-canon.mjs`
- `story/README.md`
- `story/SAGA_CONTINUITY_BRIDGE.md`
- `story/season-1/README.md`
- `story/season-1/SEASON_1_ARC_DESIGN.md`
- `story/season-1/SEASON_1_EPISODE_GUIDE.md`
- `story/season-1/SEASON_1_MASTER_OUTLINE.md`
- `story/season-2/README.md`
- `story/season-2/SEASON_2_ARC_DESIGN.md`
- `story/season-3/EPISODE_INDEX.md`
- `story/season-3/README.md`
- `story/season-3/ep01-the-facts-of-you/01_EPISODE_TREATMENT.md`
- `story/season-3/ep01-the-facts-of-you/02_SCENE_OUTLINE.md`
- `story/season-3/ep01-the-facts-of-you/03_EP01_THE_FACTS_OF_YOU_SCREENPLAY.md`
- `story/season-3/ep01-the-facts-of-you/04_CRITICAL_AUDIT_AND_REVISION_LOG.md`
- `story/season-3/ep01-the-facts-of-you/README.md`
- `systems/ECHO_AND_AXIOM_SYSTEM_V3.md`
- `website/.gitignore`
- `website/README.md`
- `website/e2e/portal.spec.ts`
- `website/eslint.config.js`
- `website/index.html`
- `website/package-lock.json`
- `website/package.json`
- `website/playwright.config.ts`
- `website/public/favicon.svg`
- `website/public/media/char-chronicler.webp`
- `website/public/media/char-kuroh.webp`
- `website/public/media/char-nyx.webp`
- `website/public/media/char-orion.webp`
- `website/public/media/char-riven.webp`
- `website/public/media/char-saelith.webp`
- `website/public/media/char-veyra-nul.webp`
- `website/public/media/ep01-facts-of-you.webp`
- `website/public/media/hero-loop.mp4`
- `website/public/media/hero-poster-4k.webp`
- `website/public/media/hero-poster.jpg`
- `website/public/media/hero-poster.webp`
- `website/public/media/hero-reel-audio.mp4`
- `website/public/media/manga/manga-ch0-p1.webp`
- `website/public/media/manga/manga-ch0-p2.webp`
- `website/public/media/manga/manga-ch0-p3.webp`
- `website/public/media/manga/manga-ch0-p4.webp`
- `website/public/media/s3-premiere-teaser.mp4`
- `website/public/media/world-archive-citadel.webp`
- `website/public/media/world-vael-district.webp`
- `website/scripts/index-lore.ts`
- `website/scripts/lore-parser.ts`
- `website/src/App.tsx`
- `website/src/components/CharacterSpotlight.tsx`
- `website/src/components/CountUp.tsx`
- `website/src/components/HeroReel.tsx`
- `website/src/components/Layout.tsx`
- `website/src/components/LensProvider.tsx`
- `website/src/components/Lightbox.tsx`
- `website/src/components/MarkdownBody.tsx`
- `website/src/components/MediaCard.tsx`
- `website/src/components/PremierePlayer.tsx`
- `website/src/components/Reveal.tsx`
- `website/src/components/ScrollProgress.tsx`
- `website/src/components/SlidingPills.tsx`
- `website/src/components/StatusBadge.tsx`
- `website/src/components/TrailerModal.tsx`
- `website/src/components/lens-context.ts`
- `website/src/components/lightbox-context.ts`
- `website/src/generated/lore-index.json`
- `website/src/hooks/useTilt.ts`
- `website/src/lib/cast.ts`
- `website/src/lib/lens-copy.ts`
- `website/src/lib/lore.ts`
- `website/src/lib/media.ts`
- `website/src/lib/motion.ts`
- `website/src/lib/rain-audio.ts`
- `website/src/lib/saga.ts`
- `website/src/lib/types.ts`
- `website/src/main.tsx`
- `website/src/pages/ArchiveDetailPage.tsx`
- `website/src/pages/ArchivePage.tsx`
- `website/src/pages/ChapterZeroPage.tsx`
- `website/src/pages/CharacterDetailPage.tsx`
- `website/src/pages/CharactersPage.tsx`
- `website/src/pages/EpisodePage.tsx`
- `website/src/pages/HomePage.tsx`
- `website/src/pages/StoryPage.tsx`
- `website/src/pages/SystemsPage.tsx`
- `website/src/pages/TimelinePage.tsx`
- `website/src/pages/TrailersPage.tsx`
- `website/src/pages/WorldsPage.tsx`
- `website/src/styles.css`
- `website/src/vite-env.d.ts`
- `website/tests/lore-parser.test.ts`
- `website/tsconfig.json`
- `website/vercel.json`
- `website/vite.config.ts`
- `website/vitest.config.ts`

## Modified files

- `README.md`
- `bible/ANCIENT_NEXUS_EMPIRE.md`
- `bible/ARCHIVE_ASCENDANT.md`
- `bible/CHANGELOG_CHRONOLOGY_LAYER.md`
- `bible/FRANCHISE_BIBLE.md`
- `bible/GLOSSARY.md`
- `bible/THE_ENGINE_OF_ECHOES.md`
- `bible/THE_FIRST_ARCHIVISTS.md`
- `bible/THE_GREAT_REWRITE_CYCLE.md`
- `bible/THE_SEVEN_CHRONICLERS.md`
- `bible/WORLD_HISTORY.md`
- `characters/KUROH.md`
- `characters/NYX.md`
- `characters/NYX_PRIME_DOSSIER.md`
- `characters/ORION.md`
- `characters/ORION_PRIME_DOSSIER.md`
- `characters/RELATIONSHIP_MATRIX.md`
- `characters/ROADMAP.md`
- `characters/SAELITH.md`
- `characters/SAELITH_PRIME_DOSSIER.md`
- `characters/THE_CHRONICLER_PRIME_DOSSIER.md`
- `characters/VEYRA_NUL_PRIME_DOSSIER.md`
- `chronology/CHRONOLOGY_INDEX.md`
- `chronology/ancient-nexus-empire/events.md`
- `chronology/ancient-nexus-empire/overview.md`
- `chronology/ancient-nexus-empire/people.md`
- `chronology/ancient-nexus-empire/places.md`
- `chronology/ancient-nexus-empire/secrets.md`
- `chronology/archive-ascendant-era/events.md`
- `chronology/archive-ascendant-era/overview.md`
- `chronology/archive-ascendant-era/people.md`
- `chronology/archive-ascendant-era/places.md`
- `chronology/archive-ascendant-era/secrets.md`
- `chronology/current-narrative-era/events.md`
- `chronology/current-narrative-era/overview.md`
- `chronology/current-narrative-era/people.md`
- `chronology/current-narrative-era/places.md`
- `chronology/current-narrative-era/secrets.md`
- `chronology/first-archivists-era/events.md`
- `chronology/first-archivists-era/overview.md`
- `chronology/first-archivists-era/people.md`
- `chronology/first-archivists-era/places.md`
- `chronology/first-archivists-era/secrets.md`
- `chronology/fracture-era/events.md`
- `chronology/fracture-era/people.md`
- `chronology/fracture-era/places.md`
- `chronology/fracture-era/secrets.md`
- `chronology/pre-archive-age/events.md`
- `chronology/pre-archive-age/overview.md`
- `chronology/pre-archive-age/people.md`
- `chronology/pre-archive-age/places.md`
- `chronology/pre-archive-age/secrets.md`
- `factions/ASTRAL_CHOIR.md`
- `factions/CRIMSON_COVENANT.md`
- `factions/FACTION_INDEX.md`
- `factions/FREEBORN_ARMADA.md`
- `factions/VOIDBORN.md`
- `factions/archive-ascendant/README.md`
- `factions/archive-ascendant/ideology.md`
- `factions/red-margin-conclave/README.md`
- `factions/red-margin-conclave/ideology.md`
- `factions/vael-crown/README.md`
- `factions/vael-crown/ideology.md`
- `factions/witness-collective/README.md`
- `factions/witness-collective/ideology.md`
- `systems/ECHO_AND_AXIOM_SYSTEM.md`
- `systems/ECHO_AND_AXIOM_SYSTEM_V2.md`
- `systems/ECHO_CLASSES.md`
- `timelines/MASTER_TIMELINE.md`
- `timelines/SEASON_ARCHITECTURE.md`
- `website/ROADMAP.md`
- `worlds/CITIES.md`
- `worlds/KAIZOKU.md`
- `worlds/KYOKA.md`
- `worlds/NEXUS_CORE.md`
- `worlds/SHINRA.md`
- `worlds/VOID.md`

## Moved files

- `R093	story/SEASON_1_EPISODE_GUIDE.md	story/season-1/SEASON_1_EPISODE_GUIDE.md`
- `R093	story/SEASON_1_MASTER_OUTLINE.md	story/season-1/SEASON_1_MASTER_OUTLINE.md`

## Superseded legacy docs moved or flagged under archive/legacy-drafts/

Originals from `main` were copied into `archive/legacy-drafts/` with provenance. Live paths were then reconciled rather than silently erased.

- `archive/legacy-drafts/bible__FRANCHISE_BIBLE.md`
- `archive/legacy-drafts/bible__GLOSSARY.md`
- `archive/legacy-drafts/bible__WORLD_HISTORY.md`
- `archive/legacy-drafts/characters__KUROH.md`
- `archive/legacy-drafts/characters__NYX.md`
- `archive/legacy-drafts/characters__ORION.md`
- `archive/legacy-drafts/characters__SAELITH.md`
- `archive/legacy-drafts/factions__ASTRAL_CHOIR.md`
- `archive/legacy-drafts/factions__CRIMSON_COVENANT.md`
- `archive/legacy-drafts/factions__FREEBORN_ARMADA.md`
- `archive/legacy-drafts/factions__VOIDBORN.md`
- `archive/legacy-drafts/systems__ECHO_AND_AXIOM_SYSTEM.md`
- `archive/legacy-drafts/systems__ECHO_CLASSES.md`
- `archive/legacy-drafts/timelines__MASTER_TIMELINE.md`
- `archive/legacy-drafts/timelines__SEASON_ARCHITECTURE.md`
- `archive/legacy-drafts/worlds__KAIZOKU.md`
- `archive/legacy-drafts/worlds__KYOKA.md`
- `archive/legacy-drafts/worlds__NEXUS_CORE.md`
- `archive/legacy-drafts/worlds__SHINRA.md`
- `archive/legacy-drafts/worlds__VOID.md`

## Canon changes and rationale

- Locked a 7-tier hierarchy and unified the old Tier A and Tier-0 labels.
- Preserved Echo Wars as an archived Season 3 title while keeping The Unwritten Testimony as the active roadmap track.
- Kept Vael Crown and Vael Provisional Government as dual records pending creator naming lock.
- Archived early faction stubs instead of treating them as current organizations.
- Registered verified events with relative ordering only.
- Marked Echo/Axiom V1 and V2 superseded; kept V3 as the current writeup with honest under-review status.
- Built the website as Tier 6 presentation that reads repository Markdown.
- Kept internal audit and this reconciliation report out of the public lore index.

## Merge-conflict check against main

`git merge-tree --write-tree main HEAD` succeeded and wrote a clean tree. No conflict markers were produced. PR #1 is mergeable into `main` at `f9bdbb4`.
