---
id: website-readme-001
type: presentation
status: presentation
---

# Nexus Chronicles Portal

Cinematic archival website. At build time, `scripts/index-lore.ts` parses repository Markdown and writes `src/generated/lore-index.json`. UI components read that index. They do not keep a second lore bible.

## Commands

```bash
npm install
npm run verify
npx playwright test
npm run dev
```
