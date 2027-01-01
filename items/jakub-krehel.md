# Jakub Krehel Skills (jakubkrehel/skills)

Same page as https://design.oryks.org/items/jakubkrehel-skills.md

> Pack of 17 small skills, one per craft: accessibility, colour, layout, motion, type, UI polish and writing. Also reviews a whole screen or a pull request, checks every screen width, builds from Figma and shows component states.

- **Type:** Agent skill
- **Framework:** Agent skill (Claude Code, Codex, Cursor)
- **Maturity:** growing (actively developed with real adoption; check the changelog)
- **Pricing:** free: free — 17 open-source MIT skills; 2 extra subscriber-only skills at Interfaces ($11.99/month or $79.99/year)
- **License:** MIT (MIT, Apache, ISC, BSD, CC0 or Unlicense: fine for commercial use with the notice kept)
- **GitHub stars:** 14,447 (as of 2027-01-01)
- **Website:** https://github.com/jakubkrehel/skills
- **Repository:** https://github.com/jakubkrehel/skills
- **Works on:** existing work
- **Gives you:** Edited UI code, or a ranked report from the review skills
- **Needs:** A browser and running app for viewport-audit
- **Context cost:** 1,300 to 3,600 tokens to load, depending on the skill you pick, plus any reference files
- **Added:** 2026-12-22 · **Source:** Scout research

## Read without installing

Each skill in this pack has its own text: see the list below.

## Install

```sh
npx skills add jakubkrehel/skills
```

## Use when

You know which part is weak and want exact values for it, or you want a UI review of a branch or pull request.

Suits requests like: "Review the UI in this pull request", "Check this app at every screen width", "Fix our colour tokens and contrast"

## Avoid when

You want a new visual direction rather than better craft.

## Caveats

Install only the skill you need with --skill. build-design needs the Figma MCP server for Figma links. viewport-audit needs a browser and the app running. Two extra skills are paid.

## Jakub Krehel skills

Install only the one you need: `npx skills add jakubkrehel/skills --skill <name>`. "Text" is the skill itself, to read without installing.

- [better-interface](https://design.oryks.org/items/better-interface.md): Reviews a whole screen or flow across accessibility, layout, writing, type, colour, polish and motion, and returns one ranked report. (2,000 tokens) [Text](https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/better-interface/SKILL.md)
- [interface-review](https://design.oryks.org/items/interface-review.md): Reviews a branch, pull request or uncommitted change for interface problems it introduced. (2,500 tokens) [Text](https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/interface-review/SKILL.md)
- [better-ui](https://design.oryks.org/items/better-ui.md): Polishes surfaces and icons with exact values for radius, optical alignment, shadows and icon states. (1,300 tokens) [Text](https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/better-ui/SKILL.md)
- [better-layout](https://design.oryks.org/items/better-layout.md): Fixes grouping, alignment, reading order, responsive structure and room for translated text. (2,200 tokens) [Text](https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/better-layout/SKILL.md)
- [better-typography](https://design.oryks.org/items/better-typography.md): Sets and reviews type scale, spacing, font features, wrapping, truncation and punctuation. (2,900 tokens) [Text](https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/better-typography/SKILL.md)
- [better-colors](https://design.oryks.org/items/better-colors.md): Builds and checks a colour system: palettes, semantic tokens, format conversion and measured contrast. (1,700 tokens) [Text](https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/better-colors/SKILL.md)
- [better-writing](https://design.oryks.org/items/better-writing.md): Writes and reviews interface copy: labels, errors, empty states and confirmations. (2,200 tokens) [Text](https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/better-writing/SKILL.md)
- [better-motion](https://design.oryks.org/items/better-motion.md): Decides what should animate and builds it, with exact durations, easings and recipes for enters, exits, shared layout and drag. (3,600 tokens) [Text](https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/better-motion/SKILL.md)
- [better-accessibility](https://design.oryks.org/items/better-accessibility.md): Fixes keyboard, focus, ARIA, names, forms, announcements, motion and zoom against WCAG 2.2. (2,600 tokens) [Text](https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/better-accessibility/SKILL.md)
- [viewport-audit](https://design.oryks.org/items/viewport-audit.md): Checks every width from phone to desktop, fixes what breaks and saves annotated before/after screenshots. Needs a browser and the app running. (3,100 tokens) [Text](https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/viewport-audit/SKILL.md)
- [build-design](https://design.oryks.org/items/build-design.md): Builds UI from a Figma file or design image with the project's own tokens and components. Needs the Figma MCP server for Figma links. (1,500 tokens) [Text](https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/build-design/SKILL.md)
- [state-machine](https://design.oryks.org/items/state-machine.md): Shows every state of one component on a throwaway page with mock data and a switcher. (1,300 tokens) [Text](https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/state-machine/SKILL.md)
- [break](https://design.oryks.org/items/break.md): Renders one component in every scenario that can reach it and stress-tests it. (1,300 tokens) [Text](https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/break/SKILL.md)
- [variant](https://design.oryks.org/items/variant.md): Builds several variants of a component you are working on and helps you pick. (1,400 tokens) [Text](https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/variant/SKILL.md)
- [explain-interface](https://design.oryks.org/items/explain-interface.md): Explains how a site, effect or animation was built, from a live URL or a screenshot. (2,100 tokens) [Text](https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/explain-interface/SKILL.md)
- [upskill](https://design.oryks.org/items/upskill.md): Studies past agent sessions on a project and builds the skills, hooks and automations that would have saved time. (2,800 tokens) [Text](https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/upskill/SKILL.md)
- [afk](https://design.oryks.org/items/afk.md): Works on a project alone on a local branch while you are away and leaves a report. (2,800 tokens) [Text](https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/afk/SKILL.md)

## Choose something else when

- [Impeccable](https://design.oryks.org/items/impeccable.md): you want everything in one skill with commands
- [ibelick Skills (ibelick/skills)](https://design.oryks.org/items/ibelick-skills.md): you want an even smaller cleanup (baseline-ui)
- [Emil Kowalski Skills (incl. apple-design)](https://design.oryks.org/items/emil-kowalski-skills-incl-apple-design.md): the job is only motion

## Jobs it is a candidate for

- [Study how a standout site is built](https://design.oryks.org/jobs/site-studies.md)
- [Turn a Figma design into code](https://design.oryks.org/jobs/figma.md)
- [Make motion feel right](https://design.oryks.org/jobs/motion-craft.md)
- [Polish a UI that works](https://design.oryks.org/jobs/polish.md)
- [Review a design or flow](https://design.oryks.org/jobs/ux-review.md)
- [Fix type, colour, layout or wording](https://design.oryks.org/jobs/one-craft.md)
- [Make it accessible](https://design.oryks.org/jobs/accessibility.md)
- [Make it work on every screen](https://design.oryks.org/jobs/responsive.md)
- [Test states and edge cases](https://design.oryks.org/jobs/stress-test.md)
- [Try versions and edit by hand](https://design.oryks.org/jobs/variants.md)
- [Find or write a skill](https://design.oryks.org/jobs/find-skills.md)

---
From The Design Shelf (https://design.oryks.org/#item=jakubkrehel-skills). Full catalog: https://design.oryks.org/catalog.json
