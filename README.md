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

Public portal: [https://siyamkhatshwah-art.github.io/NEXUS-CHRONICLES/](https://siyamkhatshwah-art.github.io/NEXUS-CHRONICLES/)

Fan support: [https://ko-fi.com/siya184551](https://ko-fi.com/siya184551)

Press kit on the portal: [https://siyamkhatshwah-art.github.io/NEXUS-CHRONICLES/press](https://siyamkhatshwah-art.github.io/NEXUS-CHRONICLES/press)

## Press & Pitch Kit

- Live GitHub Pages site: [https://siyamkhatshwah-art.github.io/NEXUS-CHRONICLES/](https://siyamkhatshwah-art.github.io/NEXUS-CHRONICLES/)
- Fan support (Ko-fi): [https://ko-fi.com/siya184551](https://ko-fi.com/siya184551)
- Pitch Deck (PDF, 10 slides): [download from GitHub Pages](https://siyamkhatshwah-art.github.io/NEXUS-CHRONICLES/press-kit/Nexus-Chronicles-Pitch-Deck.pdf) · repo path [`website/public/press-kit/Nexus-Chronicles-Pitch-Deck.pdf`](website/public/press-kit/Nexus-Chronicles-Pitch-Deck.pdf)
- Season 1 Episode 1 Pilot Script (PDF): [download from GitHub Pages](https://siyamkhatshwah-art.github.io/NEXUS-CHRONICLES/press-kit/Nexus-Chronicles-S1E1-Pilot-Script.pdf) · repo path [`website/public/press-kit/Nexus-Chronicles-S1E1-Pilot-Script.pdf`](website/public/press-kit/Nexus-Chronicles-S1E1-Pilot-Script.pdf)
- Editable Pitch Deck (PPTX): [download from GitHub Pages](https://siyamkhatshwah-art.github.io/NEXUS-CHRONICLES/press-kit/Nexus-Chronicles-Pitch-Deck.pptx) · repo path [`website/public/press-kit/Nexus-Chronicles-Pitch-Deck.pptx`](website/public/press-kit/Nexus-Chronicles-Pitch-Deck.pptx)
- 60-Second Concept Sizzle Reel (MP4): [watch from GitHub Pages](https://siyamkhatshwah-art.github.io/NEXUS-CHRONICLES/press-kit/Nexus-Chronicles-Concept-Teaser-60s.mp4) · repo path [`website/public/press-kit/Nexus-Chronicles-Concept-Teaser-60s.mp4`](website/public/press-kit/Nexus-Chronicles-Concept-Teaser-60s.mp4)
- Chapter 1 Manga Script & Panel Breakdown (PDF, 12 pages / 49 panels): [download from GitHub Pages](https://siyamkhatshwah-art.github.io/NEXUS-CHRONICLES/press-kit/Nexus-Chronicles-Ch1-Manga-Script.pdf) · repo path [`website/public/press-kit/Nexus-Chronicles-Ch1-Manga-Script.pdf`](website/public/press-kit/Nexus-Chronicles-Ch1-Manga-Script.pdf) · Markdown source [`website/public/press-kit/Nexus-Chronicles-Ch1-Manga-Script.md`](website/public/press-kit/Nexus-Chronicles-Ch1-Manga-Script.md)
- Development Budget & 12-Month Schedule (ZAR/USD — PDF & Excel): [PDF from GitHub Pages](https://siyamkhatshwah-art.github.io/NEXUS-CHRONICLES/press-kit/Nexus-Chronicles-Dev-Budget-Schedule.pdf) · repo path [`website/public/press-kit/Nexus-Chronicles-Dev-Budget-Schedule.pdf`](website/public/press-kit/Nexus-Chronicles-Dev-Budget-Schedule.pdf) · [Excel from GitHub Pages](https://siyamkhatshwah-art.github.io/NEXUS-CHRONICLES/press-kit/Nexus-Chronicles-Dev-Budget-Schedule.xlsx) · repo path [`website/public/press-kit/Nexus-Chronicles-Dev-Budget-Schedule.xlsx`](website/public/press-kit/Nexus-Chronicles-Dev-Budget-Schedule.xlsx)

The Season 1 Episode 1 screenplay source is [`story/season-1/ep01-the-sound-before-impact/03_EP01_THE_SOUND_BEFORE_IMPACT_SCREENPLAY.md`](story/season-1/ep01-the-sound-before-impact/03_EP01_THE_SOUND_BEFORE_IMPACT_SCREENPLAY.md).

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
- GitHub Pages is live at `https://siyamkhatshwah-art.github.io/NEXUS-CHRONICLES/` and deploys automatically from `main`.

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
