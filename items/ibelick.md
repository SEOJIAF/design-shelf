# ibelick Skills (ibelick/skills)

Same page as https://design.oryks.org/items/ibelick-skills.md

> Pack of 16 design-engineering skills: quick UI cleanup, accessibility, metadata and motion-performance fixes, a DESIGN.md from an existing product, a style extracted from a reference, device frames, and photo or film shots of software.

- **Type:** Agent skill
- **Framework:** Agent skill (Claude Code, Codex, Cursor)
- **Maturity:** growing (actively developed with real adoption; check the changelog)
- **Pricing:** free: free — open-source MIT
- **License:** MIT (MIT, Apache, ISC, BSD, CC0 or Unlicense: fine for commercial use with the notice kept)
- **GitHub stars:** 3,713 (as of 2027-01-01)
- **Website:** https://github.com/ibelick/skills
- **Repository:** https://github.com/ibelick/skills
- **Works on:** existing work
- **Gives you:** Edited UI code, a DESIGN.md, or images and video
- **Needs:** A browser and ffmpeg for the photo and film skills
- **Context cost:** 400 to 4,400 tokens to load, depending on the skill you pick, plus any reference files
- **Added:** 2026-12-22 · **Source:** Scout research

## Read without installing

Each skill in this pack has its own text: see the list below.

## Install

```sh
npx skills add ibelick/skills
```

## Use when

You want a small, quick fix to UI code, want to capture a look for agents to follow, or need product images and video.

Suits requests like: "Quickly clean up this page", "Write a DESIGN.md for our app", "Show our app on a phone for the launch post"

## Avoid when

You want a deep redesign, or to search a much bigger skill catalog.

## Caveats

Install only the skill you need with --skill. refine-taste only works on a canvas made by extract-taste.

## Ibelick skills

Install only the one you need: `npx skills add ibelick/skills --skill <name>`. "Text" is the skill itself, to read without installing.

- [baseline-ui](https://design.oryks.org/items/baseline-ui.md): Quick cleanup of spacing, hierarchy, type and small layout issues. The smallest polish skill on the shelf. (900 tokens) [Text](https://raw.githubusercontent.com/ibelick/skills/main/skills/baseline-ui/SKILL.md)
- [improve-ui](https://design.oryks.org/items/improve-ui.md): Checks a product surface against its own design rules and writes fix plans for another agent. Does not edit code. (2,000 tokens) [Text](https://raw.githubusercontent.com/ibelick/skills/main/skills/improve-ui/SKILL.md)
- [fixing-accessibility](https://design.oryks.org/items/fixing-accessibility.md): Finds and fixes ARIA, keyboard, focus, contrast and form-error problems in HTML. (1,200 tokens) [Text](https://raw.githubusercontent.com/ibelick/skills/main/skills/fixing-accessibility/SKILL.md)
- [fixing-motion-performance](https://design.oryks.org/items/fixing-motion-performance.md): Finds and fixes layout thrashing, scroll-linked motion and blur that make animations stutter. (1,400 tokens) [Text](https://raw.githubusercontent.com/ibelick/skills/main/skills/fixing-motion-performance/SKILL.md)
- [fixing-metadata](https://design.oryks.org/items/fixing-metadata.md): Fixes titles, descriptions, Open Graph and Twitter cards, canonical URLs, favicons and structured data. (1,100 tokens) [Text](https://raw.githubusercontent.com/ibelick/skills/main/skills/fixing-metadata/SKILL.md)
- [create-design-md](https://design.oryks.org/items/create-design-md.md): Writes a DESIGN.md from an existing repo or public website so agents keep to its look. (4,100 tokens) [Text](https://raw.githubusercontent.com/ibelick/skills/main/skills/create-design-md/SKILL.md)
- [extract-taste](https://design.oryks.org/items/extract-taste.md): Turns a reference (site, image, video or app) into a code canvas of its palette, fonts, type scale and key elements. (3,500 tokens) [Text](https://raw.githubusercontent.com/ibelick/skills/main/skills/extract-taste/SKILL.md)
- [refine-taste](https://design.oryks.org/items/refine-taste.md): Brings a taste canvas closer to its source, one version at a time. Needs a canvas made by extract-taste. (1,400 tokens) [Text](https://raw.githubusercontent.com/ibelick/skills/main/skills/refine-taste/SKILL.md)
- [find-references](https://design.oryks.org/items/find-references.md): Finds visual references for an image, site, quote, song or idea, each linked to its source. Needs web access. (1,600 tokens) [Text](https://raw.githubusercontent.com/ibelick/skills/main/skills/find-references/SKILL.md)
- [component-canvas](https://design.oryks.org/items/component-canvas.md): Shows existing components and their variants on one pan-and-zoom canvas. (2,200 tokens) [Text](https://raw.githubusercontent.com/ibelick/skills/main/skills/component-canvas/SKILL.md)
- [create-canvas](https://design.oryks.org/items/create-canvas.md): Builds a freeform canvas to explore and compare anything. (3,400 tokens) [Text](https://raw.githubusercontent.com/ibelick/skills/main/skills/create-canvas/SKILL.md)
- [device-frames](https://design.oryks.org/items/device-frames.md): Puts screenshots, video or live UI inside phone, tablet, laptop, watch or browser frames. (4,400 tokens) [Text](https://raw.githubusercontent.com/ibelick/skills/main/skills/device-frames/SKILL.md)
- [photographing-software](https://design.oryks.org/items/photographing-software.md): Makes photo-like images of software on a real-looking screen, with depth of field and room light. Needs a browser. (4,400 tokens) [Text](https://raw.githubusercontent.com/ibelick/skills/main/skills/photographing-software/SKILL.md)
- [filming-software](https://design.oryks.org/items/filming-software.md): Makes an MP4 product film of a site or app that looks filmed through a lens. Needs a browser and ffmpeg. (2,600 tokens) [Text](https://raw.githubusercontent.com/ibelick/skills/main/skills/filming-software/SKILL.md)
- [session-reels](https://design.oryks.org/items/session-reels.md): Turns past coding sessions into short visual reels you can export as MP4. (1,200 tokens) [Text](https://raw.githubusercontent.com/ibelick/skills/main/skills/session-reels/SKILL.md)
- [ui-skills-root](https://design.oryks.org/items/ui-skills-root.md): Picks the smallest useful UI skill through the ui-skills CLI. (400 tokens) [Text](https://raw.githubusercontent.com/ibelick/skills/main/skills/ui-skills-root/SKILL.md)

## Choose something else when

- [Unslop](https://design.oryks.org/items/unslop.md): the screen needs a real redesign
- [Jakub Krehel Skills (jakubkrehel/skills)](https://design.oryks.org/items/jakubkrehel-skills.md): you want deeper rules per craft
- [UI Skills (registry, CLI and MCP)](https://design.oryks.org/items/ui-skills.md): you want to search a larger catalog

## Jobs it is a candidate for

- [Find inspiration](https://design.oryks.org/jobs/references.md)
- [Turn a look into rules agents follow](https://design.oryks.org/jobs/capture-style.md)
- [Fix janky or excessive motion](https://design.oryks.org/jobs/fix-motion.md)
- [Make posters, mockups or store images](https://design.oryks.org/jobs/images.md)
- [Make a product or launch video](https://design.oryks.org/jobs/product-video.md)
- [Stop it looking AI-made](https://design.oryks.org/jobs/unslop.md)
- [Polish a UI that works](https://design.oryks.org/jobs/polish.md)
- [Review a design or flow](https://design.oryks.org/jobs/ux-review.md)
- [Fix type, colour, layout or wording](https://design.oryks.org/jobs/one-craft.md)
- [Make it accessible](https://design.oryks.org/jobs/accessibility.md)
- [Try versions and edit by hand](https://design.oryks.org/jobs/variants.md)

---
From The Design Shelf (https://design.oryks.org/#item=ibelick-skills). Full catalog: https://design.oryks.org/catalog.json
