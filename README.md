---
id: readme-001
type: repository-index
status: governance
canon_status: canon
last_reviewed: 2026-12-26
---

# NEXUS CHRONICLES

Worlds collide. Truth dies. Legends are born.

**If reality can be rewritten, who has the right to decide which version survives?**

Public portal: [https://nexus-chronicles.apps.grok.bot](https://nexus-chronicles.apps.grok.bot)

## What this is

Nexus Chronicles is an original science-fantasy anime and manga franchise about fractured realms, Echo and Axiom claims, Narrative Debt, and a continuity intelligence that edits history in the name of survival.

The saga is structured as a **3-season Opening Trilogy** (*Season 1: The Fracture* — locked 12-episode cour, *Season 2: The Constructed Crown*, *Season 3: The Unwritten Testimony*) inside a **larger 6-season cosmological saga** (Seasons 4–6 remain unmapped later seasons). Locked canon calls are recorded in `governance/CANON_DECISION_MEMO.md`.

This repository is the canon source. The portal in `website/` reads that Markdown at build time.

## What a visitor can use today

- The lore portal, character pages, worlds, core factions (Archive Ascendant, Vael Crown, Witness Collective, Red Margin Conclave), chronology, and the governing Echo/Axiom V3 power system
- Chapter 0, a four-panel prologue
- Season 3, Episode 1, *The Facts of You*, including treatment, scene outline, and screenplay
- Short teaser reels and the Interactive Overture

## What is not finished

- Season 3 Episodes 2–12 are official titles only; full scripts are not yet written
- Season 1 (12 episodes) and Season 2 have arc designs, not finished episode scripts
- Seasons 4–6 remain unmapped later seasons of the six-season cosmological saga
- GitHub Pages is not enabled for this repository. The live portal URL above is the public site.

## Run the portal

```bash
cd website
npm install
npm run verify
npm run dev
```

## Directory map

| Path | Role |
|---|---|
| `bible/` | Tier 0 cosmology, Archive law, glossary, franchise bible |
| `systems/` | Echo and Axiom frameworks. **V3** is governing Tier 1 canon; V1 and V2 are superseded. |
| `worlds/` | Realms and Nexus Core |
| `factions/` | Core Archive-era factions (`Vael Crown` standardized) and index |
| `characters/` | Prime dossiers (Riven's Axiom intentionally unconfirmed in-universe) and relationship matrix |
| `chronology/` | Six modular eras |
| `events/` | Event registry |
| `story/` | Opening Trilogy outlines, 12-episode Season 1 cour, arc designs, and Episode 1 package |
| `governance/` | Canon policy, hierarchy, decision memo, continuity rules, and changelog |
| `archive/` | Superseded drafts with provenance |
| `website/` | Lore portal |

## Rights

See `LICENSE`. All rights reserved.
