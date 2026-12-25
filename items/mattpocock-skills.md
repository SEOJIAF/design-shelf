# Matt Pocock Skills (mattpocock/skills)

> Pack of small engineering skills you call when you need them: question a plan, write a spec, split tickets, test first, find hard bugs, review code, improve architecture and hand work over.

- **Type:** Agent skill
- **Framework:** Agent skills (Claude Code, Cursor, Codex and others)
- **Maturity:** established (widely used and stable; safe default)
- **Pricing:** free: free
- **License:** MIT (MIT, Apache, ISC, BSD or Unlicense: fine for commercial use with the notice kept)
- **GitHub stars:** 356,778 (as of 2026-12-24)
- **Website:** https://github.com/mattpocock/skills
- **Repository:** https://github.com/mattpocock/skills
- **Works on:** new work and existing work
- **Gives you:** Specs, tickets, reviews or fixes, depending on the skill
- **Needs:** nothing beyond the agent
- **Context cost:** 300 to 2,700 tokens to load, depending on the skill you pick, plus any reference files
- **Added:** 2026-12-24 · **Source:** Instagram reel (reel DeumR-AE7Xy)

## Install

```sh
npx skills@latest add mattpocock/skills
```

## Use when

You want to stay in charge and pull in one engineering practice at a time.

Suits requests like: "Grill me on this plan", "Turn this chat into tickets"

## Avoid when

You want one process that runs by itself, or visual design help.

## Caveats

Install setup-matt-pocock-skills with your picks and run it first. Some skills are marked in progress.

## Matt Pocock skills

Install only the one you need: `npx skills@latest add mattpocock/skills --skill <name>`

- `grilling`: Questions you hard about a plan before you commit to it. (500 tokens)
- `to-spec`: Turns the conversation into a spec on your issue tracker. (800 tokens)
- `to-tickets`: Splits a plan or spec into small tickets with their dependencies. (1,400 tokens)
- `tdd`: Test-first development. (1,000 tokens)
- `diagnosing-bugs`: Works through hard bugs and slowdowns step by step. (2,200 tokens)
- `code-review`: Reviews a branch against the repo's standards and against its spec. (1,700 tokens)
- `improve-codebase-architecture`: Finds places where the code structure should be simpler and shows them in a report. (1,500 tokens)
- `prototype`: Builds a throwaway prototype to answer a design question. (700 tokens)
- `handoff`: Condenses the conversation so another agent can continue. (300 tokens)
- `writing-for-agents`: Writes skills, AGENTS.md and CLAUDE.md well. (2,700 tokens)
- `setup-matt-pocock-skills`: Sets up the tracker, labels and docs the engineering skills use. Run it first. (1,900 tokens)

## Choose something else when

- [Superpowers (obra/superpowers)](https://design.oryks.org/items/superpowers.md): you want the whole process enforced
- [Agent Skills (addyosmani/agent-skills)](https://design.oryks.org/items/addyosmani-agent-skills.md): you want security, performance and launch checklists

## Jobs it is a candidate for

- [Give the agent a way of working](https://design.oryks.org/jobs/coding-process.md)
- [Find or write a skill](https://design.oryks.org/jobs/find-skills.md)

---
From The Design Shelf (https://design.oryks.org/#item=mattpocock-skills). Full catalog: https://design.oryks.org/catalog.json
