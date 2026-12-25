# Find or write a skill

For requests like: "is there a skill for this", "create a skill", "write AGENTS.md".

Listed by fit, not popularity. Compare each "Pick when" with this case and take the closest one that passes your stack, price, license and needs. "Default" is the pick when nothing else is closer.

## 1. UI Skills (registry, CLI and MCP)

- **Pick when:** Search a large catalog for the smallest skill that fits
- **What it does:** Open registry, CLI and MCP server (https://www.ui-skills.com/mcp) indexing 906 design-engineering skills from 112 repos plus 18 DESIGN.md patterns.
- **Skip when:** You expect npx skills add ibelick/ui-skills to install skills directly (use ibelick/skills).
- **Facts:** Tool; CLI and MCP server (Node.js 22.19+); free; MIT; growing
- **Install:** `npx ui-skills start`
- **Card:** https://design.oryks.org/items/ui-skills.md

## 2. skill-creator (from Anthropic Skills)

- **Pick when:** Write a skill and test that it triggers
- **What it does:** Creates, tests and improves skills, including how reliably they trigger.
- **Facts:** Agent skill; free; Apache-2.0 (per README); established; about 8,300 tokens to load
- **Install:** `npx skills add anthropics/skills --skill skill-creator`
- **Card:** https://design.oryks.org/items/anthropic-skills.md (covers the whole pack)

## 3. writing-for-agents (from Matt Pocock Skills)

- **Pick when:** Write skills, AGENTS.md or CLAUDE.md well
- **What it does:** Writes skills, AGENTS.md and CLAUDE.md well.
- **Facts:** Agent skill; free; MIT; established; about 2,700 tokens to load
- **Install:** `npx skills@latest add mattpocock/skills --skill writing-for-agents`
- **Card:** https://design.oryks.org/items/mattpocock-skills.md (covers the whole pack)

## 4. upskill (from Jakub Krehel Skills)

- **Pick when:** Find out which skills your past sessions needed
- **What it does:** Studies past agent sessions on a project and builds the skills, hooks and automations that would have saved time.
- **Facts:** Agent skill; free; MIT; growing; about 2,800 tokens to load
- **Install:** `npx skills add jakubkrehel/skills --skill upskill`
- **Card:** https://design.oryks.org/items/jakubkrehel-skills.md (covers the whole pack)

---
Read the card of your pick before you recommend it: it has the caveats. Checked 2026-12-25. All jobs: https://design.oryks.org/jobs.json
