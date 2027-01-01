# Anthropic Skills (anthropics/skills)

Same page as https://design.oryks.org/items/anthropic-skills.md

> Anthropic's own example skills: frontend design, posters, generative art, web app testing, Word, Excel, PowerPoint and PDF files, MCP servers, and a skill for writing skills.

- **Type:** Agent skill
- **Framework:** Agent Skills (Claude Code, Claude.ai, API)
- **Maturity:** established (widely used and stable; safe default)
- **Pricing:** free: free — Claude usage costs extra
- **License:** Apache-2.0 (per README) (MIT, Apache, ISC, BSD, CC0 or Unlicense: fine for commercial use with the notice kept)
- **GitHub stars:** 211,677 (as of 2027-01-01)
- **Website:** https://github.com/anthropics/skills
- **Repository:** https://github.com/anthropics/skills
- **Works on:** new work and existing work
- **Gives you:** Depends on the skill: UI code, images, files or a new skill
- **Needs:** Python for the file and testing skills
- **Context cost:** about 2,300 tokens to load, plus any reference files
- **Added:** 2026-12-24 · **Source:** Instagram reel (reel DeumR-AE7Xy)

## Read without installing

Each skill in this pack has its own text: see the list below.

## Install

```sh
npx skills add anthropics/skills --skill frontend-design
```

## Use when

You want an official, simple starting point, need office files, or want to write your own skill.

Suits requests like: "Make a poster as a PDF", "Test this local web app", "Help me write a skill"

## Avoid when

You want deep design work: frontend-design is short guidance with no checks.

## Caveats

Published as examples, so test before relying on them. Several are already built into Claude's own apps.

## Anthropic skills

Install only the one you need: `npx skills add anthropics/skills --skill <name>`. "Text" is the skill itself, to read without installing.

- [frontend-design](https://design.oryks.org/items/frontend-design.md): Short guidance for distinctive UI: direction, type and choices that do not read as templates. No scripts. (2,300 tokens) [Text](https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md)
- [canvas-design](https://design.oryks.org/items/canvas-design.md): Makes posters and static art as PNG or PDF. (3,000 tokens) [Text](https://raw.githubusercontent.com/anthropics/skills/main/skills/canvas-design/SKILL.md)
- [algorithmic-art](https://design.oryks.org/items/algorithmic-art.md): Makes generative p5.js art with seeds and live parameters. (4,900 tokens) [Text](https://raw.githubusercontent.com/anthropics/skills/main/skills/algorithmic-art/SKILL.md)
- [theme-factory](https://design.oryks.org/items/theme-factory.md): Applies one of ten ready colour and font themes, or a new one, to slides, docs or pages. (800 tokens) [Text](https://raw.githubusercontent.com/anthropics/skills/main/skills/theme-factory/SKILL.md)
- [webapp-testing](https://design.oryks.org/items/webapp-testing.md): Tests a local web app with Playwright: clicks, screenshots and console logs. Needs Python and Playwright. (1,000 tokens) [Text](https://raw.githubusercontent.com/anthropics/skills/main/skills/webapp-testing/SKILL.md)
- [web-artifacts-builder](https://design.oryks.org/items/web-artifacts-builder.md): Builds multi-component claude.ai artifacts with React, Tailwind and shadcn/ui. Needs Node. (800 tokens) [Text](https://raw.githubusercontent.com/anthropics/skills/main/skills/web-artifacts-builder/SKILL.md)
- [slack-gif-creator](https://design.oryks.org/items/slack-gif-creator.md): Makes animated GIFs that fit Slack's limits. Needs Python. (2,000 tokens) [Text](https://raw.githubusercontent.com/anthropics/skills/main/skills/slack-gif-creator/SKILL.md)
- [skill-creator](https://design.oryks.org/items/skill-creator.md): Creates, tests and improves skills, including how reliably they trigger. (8,300 tokens) [Text](https://raw.githubusercontent.com/anthropics/skills/main/skills/skill-creator/SKILL.md)
- [mcp-builder](https://design.oryks.org/items/mcp-builder.md): Guides building an MCP server in Python or TypeScript. (2,800 tokens) [Text](https://raw.githubusercontent.com/anthropics/skills/main/skills/mcp-builder/SKILL.md)
- [pptx](https://design.oryks.org/items/pptx.md): Creates and edits PowerPoint decks. Needs Python and Node. (7,100 tokens) [Text](https://raw.githubusercontent.com/anthropics/skills/main/skills/pptx/SKILL.md)
- [docx](https://design.oryks.org/items/docx.md): Creates and edits Word documents. Needs Python. (1,900 tokens) [Text](https://raw.githubusercontent.com/anthropics/skills/main/skills/docx/SKILL.md)
- [pdf](https://design.oryks.org/items/pdf.md): Reads, fills, merges and creates PDFs. Needs Python. (2,000 tokens) [Text](https://raw.githubusercontent.com/anthropics/skills/main/skills/pdf/SKILL.md)
- [xlsx](https://design.oryks.org/items/xlsx.md): Creates and edits spreadsheets. Needs Python. (2,400 tokens) [Text](https://raw.githubusercontent.com/anthropics/skills/main/skills/xlsx/SKILL.md)

## Choose something else when

- [Taste Skill (Leonxlnx/taste-skill)](https://design.oryks.org/items/taste-skill-leonxlnx-taste-skill.md): you want a full page designed and checked
- [Playwright MCP](https://design.oryks.org/items/playwright-mcp.md): you want live browser control instead of test scripts

## Jobs it is a candidate for

- [Design a new website or landing page](https://design.oryks.org/jobs/new-page.md)
- [Make posters, mockups or store images](https://design.oryks.org/jobs/images.md)
- [Let the agent see and test the page](https://design.oryks.org/jobs/see-the-page.md)
- [Find or write a skill](https://design.oryks.org/jobs/find-skills.md)

---
From The Design Shelf (https://design.oryks.org/#item=anthropic-skills). Full catalog: https://design.oryks.org/catalog.json
