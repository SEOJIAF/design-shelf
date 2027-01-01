# Superpowers (obra/superpowers)

Same page as https://design.oryks.org/items/superpowers.md

> Plugin that takes an agent through a full process: work out the idea, write a plan, build test-first, debug by cause, get a review, and prove it works before saying it is done. Its skills start by themselves.

- **Type:** Agent skill
- **Framework:** Agent plugin (Claude Code, Codex, Grok and others)
- **Maturity:** established (widely used and stable; safe default)
- **Pricing:** free: free
- **License:** MIT (MIT, Apache, ISC, BSD, CC0 or Unlicense: fine for commercial use with the notice kept)
- **GitHub stars:** 343,216 (as of 2027-01-01)
- **Website:** https://github.com/obra/superpowers
- **Repository:** https://github.com/obra/superpowers
- **Works on:** new work and existing work
- **Gives you:** A process: plan, tests, reviews
- **Needs:** nothing beyond the agent
- **Context cost:** 600 to 5,000 tokens to load, depending on the skill you pick, plus any reference files
- **Added:** 2026-12-24 · **Source:** Instagram reel (reel DeumR-AE7Xy)

## Read without installing

Each skill in this pack has its own text: see the list below.

## Install

```sh
/plugin install superpowers@claude-plugins-official
```

## Use when

You are building a larger feature and want one enforced process from idea to merge.

Suits requests like: "Build this feature properly, with a plan and tests"

## Avoid when

You mostly make quick edits, or want to pick single practices.

## Caveats

Checks for a matching skill before every reply, so small tasks take longer. Its optional visual companion loads a logo that reports the version; this can be turned off.

## Superpowers skills

They install together. "Text" is the skill itself, to read without installing.

- [brainstorming](https://design.oryks.org/items/brainstorming.md): Works out what to build before anything is made. (4,400 tokens) [Text](https://raw.githubusercontent.com/obra/superpowers/main/skills/brainstorming/SKILL.md)
- [writing-plans](https://design.oryks.org/items/writing-plans.md): Turns a spec into a step-by-step plan before touching code. (2,600 tokens) [Text](https://raw.githubusercontent.com/obra/superpowers/main/skills/writing-plans/SKILL.md)
- [executing-plans](https://design.oryks.org/items/executing-plans.md): Carries out a written plan in the current session. (5,000 tokens) [Text](https://raw.githubusercontent.com/obra/superpowers/main/skills/executing-plans/SKILL.md)
- [subagent-driven-development](https://design.oryks.org/items/subagent-driven-development.md): Carries out a plan with a fresh subagent per task. (5,000 tokens) [Text](https://raw.githubusercontent.com/obra/superpowers/main/skills/subagent-driven-development/SKILL.md)
- [test-driven-development](https://design.oryks.org/items/superpowers-test-driven-development.md): Writes the failing test first. (2,400 tokens) [Text](https://raw.githubusercontent.com/obra/superpowers/main/skills/test-driven-development/SKILL.md)
- [systematic-debugging](https://design.oryks.org/items/systematic-debugging.md): Finds the cause of a bug before proposing a fix. (2,400 tokens) [Text](https://raw.githubusercontent.com/obra/superpowers/main/skills/systematic-debugging/SKILL.md)
- [requesting-code-review](https://design.oryks.org/items/requesting-code-review.md): Has finished work reviewed before merging. (600 tokens) [Text](https://raw.githubusercontent.com/obra/superpowers/main/skills/requesting-code-review/SKILL.md)
- [verification-before-completion](https://design.oryks.org/items/verification-before-completion.md): Runs the checks before claiming something is done. (900 tokens) [Text](https://raw.githubusercontent.com/obra/superpowers/main/skills/verification-before-completion/SKILL.md)
- [writing-skills](https://design.oryks.org/items/writing-skills.md): Creates and tests new skills. (4,200 tokens) [Text](https://raw.githubusercontent.com/obra/superpowers/main/skills/writing-skills/SKILL.md)

## Choose something else when

- [Matt Pocock Skills (mattpocock/skills)](https://design.oryks.org/items/mattpocock-skills.md): you want to choose small skills one by one
- [Agent Skills (addyosmani/agent-skills)](https://design.oryks.org/items/addyosmani-agent-skills.md): you want coverage up to launch and security
- [Karpathy-Inspired Guidelines (andrej-karpathy-skills)](https://design.oryks.org/items/andrej-karpathy-skills.md): you want a few rules, not a process

## Jobs it is a candidate for

- [Give the agent a way of working](https://design.oryks.org/jobs/coding-process.md)

---
From The Design Shelf (https://design.oryks.org/#item=superpowers). Full catalog: https://design.oryks.org/catalog.json
