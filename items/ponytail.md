# Ponytail

> Makes a coding agent find the smallest change that fully solves the task and reply briefly. Also has skills to review a change or audit a whole repo for bugs, bloat and code to delete.

- **Type:** Agent skill
- **Framework:** Agent plugin (Claude Code and others)
- **Maturity:** established (widely used and stable; safe default)
- **Pricing:** free: free
- **License:** MIT (MIT, Apache, ISC, BSD or Unlicense: fine for commercial use with the notice kept)
- **GitHub stars:** 219,204 (as of 2026-12-24)
- **Website:** https://ponytail.dev
- **Repository:** https://github.com/DietrichGebert/ponytail
- **Works on:** existing work
- **Gives you:** Smaller diffs and shorter replies
- **Needs:** nothing beyond the agent
- **Context cost:** about 900 tokens to load, plus any reference files
- **Added:** 2026-12-24 · **Source:** Instagram reel (reel DeumR-AE7Xy)

## Install

```sh
npx skills add DietrichGebert/ponytail
```

## Use when

Your agent over-builds, adds things nobody asked for, or leaves large diffs.

Suits requests like: "Keep this simple", "What can I delete from this repo?"

## Avoid when

You want detailed scaffolding or a full development process.

## Caveats

Stays on for the whole session until you say stop. The savings figures are the author's own benchmarks. ponytail-task-to-pr pushes and posts on GitHub.

## Choose something else when

- [Caveman](https://design.oryks.org/items/caveman.md): the cost comes from long replies and tool output
- [Karpathy-Inspired Guidelines (andrej-karpathy-skills)](https://design.oryks.org/items/andrej-karpathy-skills.md): you want a lighter set of rules

## Jobs it is a candidate for

- [Use fewer tokens or write less code](https://design.oryks.org/jobs/less-code.md)

---
From The Design Shelf (https://design.oryks.org/#item=ponytail). Full catalog: https://design.oryks.org/catalog.json
