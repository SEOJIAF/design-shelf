# Wondel.ai Skills (wondelai/skills)

> 67 skills that apply the methods of well-known books and style guides. Eleven cover design and UX, such as Refactoring UI, usability heuristics, web typography and microinteractions; the rest cover product, marketing, business and code.

- **Type:** Agent skill
- **Framework:** Agent skills (Claude Code, Codex, Cursor and others)
- **Maturity:** established (widely used and stable; safe default)
- **Pricing:** free: free — open-source MIT
- **License:** MIT (MIT, Apache, ISC, BSD or Unlicense: fine for commercial use with the notice kept)
- **GitHub stars:** 4,215 (as of 2027-01-01)
- **Website:** https://skills.wondel.ai/
- **Repository:** https://github.com/wondelai/skills
- **Works on:** new work and existing work
- **Gives you:** A scored review, or edited UI code and copy
- **Needs:** nothing beyond the agent
- **Context cost:** 4,900 to 7,400 tokens to load, depending on the skill you pick, plus any reference files
- **Added:** 2026-12-27 · **Source:** Instagram reel (reel Dhb9_eLBboO)

## Install

```sh
npx skills add wondelai/skills
```

## Use when

You want a design review or a decision based on a known method, such as usability heuristics.

Suits requests like: "Is this checkout easy to use?", "Make this dashboard look less cluttered", "What should this button do while it loads?"

## Avoid when

You want the full book, or one small skill that only polishes a UI.

## Caveats

Third-party summaries, not the books, and we found no sign that the authors wrote or approved them. Install only the skills you need: 67 is a lot for one agent. The book links in the repo are Amazon affiliate links.

## Wondel.ai design skills

Install only the one you need: `npx skills add wondelai/skills --skill <name>`

- `refactoring-ui`: Fixes hierarchy, spacing, color and clutter in a web screen, after the book Refactoring UI. (4,900 tokens)
- `ux-heuristics`: Audits an interface for usability and ranks the problems, after Krug and Nielsen. (5,500 tokens)
- `microinteractions`: Designs how one control responds: loading, errors, undo and feedback, after Dan Saffer. (5,600 tokens)
- `web-typography`: Chooses and pairs web fonts, sets size and line height, and fixes font loading. (5,500 tokens)
- `design-everyday-things`: Explains why a control confuses people and redesigns it, after Don Norman. (5,500 tokens)
- `top-design`: Designs or reviews a showpiece website with scroll animation or 3D. (7,400 tokens)
- `ios-hig-design`: Designs or reviews native iPhone and iPad screens. (6,100 tokens)
- `improve-retention`: Finds why people quit and makes onboarding or a key step easier, after BJ Fogg. (5,200 tokens)
- `hooked-ux`: Designs habit loops and notifications, and checks if they manipulate people, after Nir Eyal. (5,000 tokens)
- `lean-ux`: Turns a design debate into a quick test with users. (5,600 tokens)
- `steve-jobs-design-review`: A blunt review of what to cut and whether it is good enough to ship. (5,600 tokens)

## Choose something else when

- [Jakub Krehel Skills (jakubkrehel/skills)](https://design.oryks.org/items/jakubkrehel-skills.md): you want only interface craft
- [Impeccable](https://design.oryks.org/items/impeccable.md): you want one design skill with commands
- [Laws of UX](https://design.oryks.org/items/laws-of-ux.md): you want to read the principles yourself

## Jobs it is a candidate for

- [Make motion feel right](https://design.oryks.org/jobs/motion-craft.md)
- [Review a design or flow](https://design.oryks.org/jobs/ux-review.md)
- [Fix type, colour, layout or wording](https://design.oryks.org/jobs/one-craft.md)

---
From The Design Shelf (https://design.oryks.org/#item=wondelai-skills). Full catalog: https://design.oryks.org/catalog.json
