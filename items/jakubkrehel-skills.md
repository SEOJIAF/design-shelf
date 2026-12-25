# Jakub Krehel Skills (jakubkrehel/skills)

> Pack of 17 small skills, one per craft: accessibility, colour, layout, motion, type, UI polish and writing. Also reviews a whole screen or a pull request, checks every screen width, builds from Figma and shows component states.

- **Type:** Agent skill
- **Framework:** Agent skill (Claude Code, Codex, Cursor)
- **Maturity:** growing (actively developed with real adoption; check the changelog)
- **Pricing:** free: free — 17 open-source MIT skills; 2 extra subscriber-only skills at Interfaces ($11.99/month or $79.99/year)
- **License:** MIT (MIT, Apache, ISC, BSD or Unlicense: fine for commercial use with the notice kept)
- **GitHub stars:** 14,447 (as of 2026-12-24)
- **Website:** https://github.com/jakubkrehel/skills
- **Repository:** https://github.com/jakubkrehel/skills
- **Works on:** existing work
- **Gives you:** Edited UI code, or a ranked report from the review skills
- **Needs:** A browser and running app for viewport-audit
- **Context cost:** 1,300 to 3,600 tokens to load, depending on the skill you pick, plus any reference files
- **Added:** 2026-12-22 · **Source:** Scout research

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

Install only the one you need: `npx skills add jakubkrehel/skills --skill <name>`

- `better-interface`: Reviews a whole screen or flow across accessibility, layout, writing, type, colour, polish and motion, and returns one ranked report. (2,000 tokens)
- `interface-review`: Reviews a branch, pull request or uncommitted change for interface problems it introduced. (2,500 tokens)
- `better-ui`: Polishes surfaces and icons with exact values for radius, optical alignment, shadows and icon states. (1,300 tokens)
- `better-layout`: Fixes grouping, alignment, reading order, responsive structure and room for translated text. (2,200 tokens)
- `better-typography`: Sets and reviews type scale, spacing, font features, wrapping, truncation and punctuation. (2,900 tokens)
- `better-colors`: Builds and checks a colour system: palettes, semantic tokens, format conversion and measured contrast. (1,700 tokens)
- `better-writing`: Writes and reviews interface copy: labels, errors, empty states and confirmations. (2,200 tokens)
- `better-motion`: Decides what should animate and builds it, with exact durations, easings and recipes for enters, exits, shared layout and drag. (3,600 tokens)
- `better-accessibility`: Fixes keyboard, focus, ARIA, names, forms, announcements, motion and zoom against WCAG 2.2. (2,600 tokens)
- `viewport-audit`: Checks every width from phone to desktop, fixes what breaks and saves annotated before/after screenshots. Needs a browser and the app running. (3,100 tokens)
- `build-design`: Builds UI from a Figma file or design image with the project's own tokens and components. Needs the Figma MCP server for Figma links. (1,500 tokens)
- `state-machine`: Shows every state of one component on a throwaway page with mock data and a switcher. (1,300 tokens)
- `break`: Renders one component in every scenario that can reach it and stress-tests it. (1,300 tokens)
- `variant`: Builds several variants of a component you are working on and helps you pick. (1,400 tokens)
- `explain-interface`: Explains how a site, effect or animation was built, from a live URL or a screenshot. (2,100 tokens)
- `upskill`: Studies past agent sessions on a project and builds the skills, hooks and automations that would have saved time. (2,800 tokens)
- `afk`: Works on a project alone on a local branch while you are away and leaves a report. (2,800 tokens)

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
