# Find or write a skill

"Text" is the skill itself, to read without installing. Best fit first: take the closest line that suits your stack, price and license. More on any of them: https://design.oryks.org/items/<name>.md, with the name in `code`.

1. **UI Skills (registry, CLI and MCP)** (`ui-skills`): Search a large catalog for the smallest skill that fits. free, permissive, growing.
2. **skill-creator** (`skill-creator`): Write a skill and test that it triggers. free, permissive, established, 8,300 tokens. [Text](https://raw.githubusercontent.com/anthropics/skills/main/skills/skill-creator/SKILL.md)
3. **writing-for-agents** (`writing-for-agents`): Write skills, AGENTS.md or CLAUDE.md well. free, permissive, established, 2,700 tokens. [Text](https://raw.githubusercontent.com/mattpocock/skills/main/skills/productivity/writing-for-agents/SKILL.md)
4. **upskill** (`upskill`): Find out which skills your past sessions needed. free, permissive, growing, 2,800 tokens. [Text](https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/upskill/SKILL.md)

## Details

For requests like: "is there a skill for this", "create a skill", "write AGENTS.md".

### 1. UI Skills (registry, CLI and MCP)

- **Pick when:** Search a large catalog for the smallest skill that fits
- **What it does:** Open registry, CLI and MCP server (https://www.ui-skills.com/mcp) indexing 906 design-engineering skills from 112 repos plus 18 DESIGN.md patterns.
- **Skip when:** You expect npx skills add ibelick/ui-skills to install skills directly (use ibelick/skills).
- **Facts:** Tool; CLI and MCP server (Node.js 22.19+); free; MIT; growing
- **Install:** `npx ui-skills start`
- **Page:** https://design.oryks.org/items/ui-skills.md

### 2. skill-creator (from Anthropic Skills)

- **Pick when:** Write a skill and test that it triggers
- **What it does:** Creates, tests and improves skills, including how reliably they trigger.
- **Facts:** Agent skill; free; Apache-2.0 (per README); established; about 8,300 tokens to load
- **Read without installing:** https://raw.githubusercontent.com/anthropics/skills/main/skills/skill-creator/SKILL.md (4 reference files on its page)
- **Install:** `npx skills add anthropics/skills --skill skill-creator`
- **Page:** https://design.oryks.org/items/skill-creator.md

### 3. writing-for-agents (from Matt Pocock Skills)

- **Pick when:** Write skills, AGENTS.md or CLAUDE.md well
- **What it does:** Writes skills, AGENTS.md and CLAUDE.md well.
- **Facts:** Agent skill; free; MIT; established; about 2,700 tokens to load
- **Read without installing:** https://raw.githubusercontent.com/mattpocock/skills/main/skills/productivity/writing-for-agents/SKILL.md (1 reference files on its page)
- **Install:** `npx skills@latest add mattpocock/skills --skill writing-for-agents`
- **Page:** https://design.oryks.org/items/writing-for-agents.md

### 4. upskill (from Jakub Krehel Skills)

- **Pick when:** Find out which skills your past sessions needed
- **What it does:** Studies past agent sessions on a project and builds the skills, hooks and automations that would have saved time.
- **Facts:** Agent skill; free; MIT; growing; about 2,800 tokens to load
- **Read without installing:** https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/upskill/SKILL.md (2 reference files on its page)
- **Install:** `npx skills add jakubkrehel/skills --skill upskill`
- **Page:** https://design.oryks.org/items/upskill.md

---
Read the page of your pick before you recommend it: it has the caveats. Checked 2027-01-02. All jobs: https://design.oryks.org/jobs.json
