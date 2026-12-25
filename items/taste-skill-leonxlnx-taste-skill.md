# Taste Skill (Leonxlnx/taste-skill)

> Designs and builds a whole website from a brief: picks a layout direction, writes plain copy, builds the sections, then checks the page in a real browser at phone and desktop size.

- **Type:** Agent skill
- **Framework:** Agent skill (Claude Code, Codex, Cursor)
- **Maturity:** established (widely used and stable; safe default)
- **Pricing:** free: free — open-source MIT skill repo
- **License:** MIT (MIT, Apache, ISC, BSD or Unlicense: fine for commercial use with the notice kept)
- **GitHub stars:** 132,388 (as of 2026-12-24)
- **Website:** https://tasteskill.dev
- **Repository:** https://github.com/Leonxlnx/taste-skill
- **Works on:** new work and existing work
- **Gives you:** A finished, browser-checked page in your project
- **Needs:** Node 22+; Chrome or Edge for the visual check
- **Context cost:** about 1,500 tokens to load, plus any reference files
- **Added:** 2026-12-21 · **Source:** Instagram reel (reel DerxrOmTkCt, DhQijQEROr4)

## Install

```sh
npx skills add Leonxlnx/taste-skill --skill design-taste-frontend
```

## Use when

You are building or redesigning a landing page, product page, portfolio or marketing site and it needs a look of its own. It can also build a working dashboard.

Suits requests like: "Build a landing page for my ceramics studio", "Redesign this site so it stops looking like a template"

## Avoid when

The design is fine and only needs small fixes, or the content and section order must stay as they are.

## Caveats

Adds a hook that runs a Node check at the end of each turn. Full pages get at least eight sections unless you ask for fewer. New layouts need Node 22+.

## Taste Skill

Install only the one you need: `npx skills add Leonxlnx/taste-skill --skill <name>`

- `design-taste-frontend`: Designs and builds a full website or dashboard from a brief, then checks it in a browser. Needs Node 22+; Chrome or Edge for the visual check. (1,500 tokens)
- `taste-copywriting`: Writes or edits website and interface copy in plain language. Works without the design skill. (600 tokens)

## Choose something else when

- [Impeccable](https://design.oryks.org/items/impeccable.md): you want to fix one thing at a time, or it is a native app screen
- [Interface Design](https://design.oryks.org/items/interface-design.md): it is a dashboard or SaaS tool that will grow over many sessions
- [Unslop](https://design.oryks.org/items/unslop.md): the content must stay and only the look should change

## Jobs it is a candidate for

- [Design a new website or landing page](https://design.oryks.org/jobs/new-page.md)
- [Stop it looking AI-made](https://design.oryks.org/jobs/unslop.md)
- [Fix type, colour, layout or wording](https://design.oryks.org/jobs/one-craft.md)

## In stacks

- Landing page (landing-page): Agent skill
- Agent design review (agent-design-review): Art direction

---
From The Design Shelf (https://design.oryks.org/#item=taste-skill-leonxlnx-taste-skill). Full catalog: https://design.oryks.org/catalog.json
