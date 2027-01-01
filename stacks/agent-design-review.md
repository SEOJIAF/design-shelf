# Agent design review stack

> Have a coding agent audit and fix the design of an existing UI. One pick per role. Drop what your project does not need or already has.

This site is a catalog to pick tools from, not a style to copy. Take the look of your work from the brief, the project and the tool you pick, never from this site.

1. **Polish and audit: [Impeccable](https://design.oryks.org/items/impeccable.md).** Layout, type and colour critique with fixes. free; Apache-2.0; established. Install: `npx impeccable install`. Skill text: https://raw.githubusercontent.com/pbakaus/impeccable/main/plugin/skills/impeccable/SKILL.md
2. **De-generify: [Unslop](https://design.oryks.org/items/unslop.md).** Removes AI-looking UI tells. free; CC-BY-4.0 (conditions); growing. Install: `npx skills add heydamir/unslop`. Skill text: https://raw.githubusercontent.com/heydamir/unslop/main/skills/unslop/SKILL.md
3. **UX laws review: [Charles Skills (charles-design-laws)](https://design.oryks.org/items/charles-skills-charles-design-laws.md).** Severity-rated review against 20 UX laws. free; MIT; early. Install: `npx skills add LemonFace0309/charles-skills --skill charles-design-laws`. Skill text: https://raw.githubusercontent.com/LemonFace0309/charles-skills/main/skills/drops/charles-design-laws/SKILL.md
4. **HIG review: [apple-design-skill (dickwu)](https://design.oryks.org/items/apple-design-skill-dickwu.md).** Checks against Apple's Human Interface Guidelines. free; MIT; growing. Install: `npx skills add dickwu/apple-design-skill`. Skill text: https://raw.githubusercontent.com/dickwu/apple-design-skill/main/SKILL.md
5. **Browser checks: [Playwright MCP](https://design.oryks.org/items/playwright-mcp.md).** Lets the agent open and screenshot the real page. free; Apache-2.0; established. Install: `claude mcp add playwright npx @playwright/mcp@latest`.
6. **Art direction: [Taste Skill (Leonxlnx/taste-skill)](https://design.oryks.org/items/taste-skill-leonxlnx-taste-skill.md).** When the review shows it needs a new direction. free; MIT; established. Install: `npx skills add Leonxlnx/taste-skill --skill design-taste-frontend`. Skill text: https://raw.githubusercontent.com/Leonxlnx/taste-skill/main/skills/taste-skill/SKILL.md

## Watch out

- **Impeccable:** Its hook runs outside the model's approval and can download the engine on the first edit. New designs fetch directions from impeccable.style, with anonymous telemetry you can turn off.
- **Unslop:** Stops after the audit to ask before it edits, unless you say to go ahead. CC-BY-4.0: credit the author and link back when you share or adapt the skill. Image generation is optional and can cost money.
- **Charles Skills (charles-design-laws):** Written rules only, no scripts. The same repo has 29 more skills: see the skill index.
- **apple-design-skill (dickwu):** The guideline text belongs to Apple and is not covered by the MIT license. The plugin version leaves those pages out, so install it as a skill.
- **Playwright MCP:** Source reel DerxrOmTkCt was processed from caption only.
- **Taste Skill (Leonxlnx/taste-skill):** Adds a hook that runs a Node check at the end of each turn. Full pages get at least eight sections unless you ask for fewer. New layouts need Node 22+.

---
Same stack for people: https://design.oryks.org/?stack=agent-design-review. Checked 2027-01-01. Other stacks: [Landing page](https://design.oryks.org/stacks/landing-page.md), [Dashboard](https://design.oryks.org/stacks/dashboard.md), [3D hero](https://design.oryks.org/stacks/3d-hero.md), [Design system](https://design.oryks.org/stacks/design-system.md), [AI app UI](https://design.oryks.org/stacks/ai-app-ui.md).
