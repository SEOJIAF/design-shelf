# Superpowers (obra/superpowers)

> Plugin that takes an agent through a full process: work out the idea, write a plan, build test-first, debug by cause, get a review, and prove it works before saying it is done. Its skills start by themselves.

- **Type:** Agent skill
- **Framework:** Agent plugin (Claude Code, Codex, Grok and others)
- **Maturity:** established (widely used and stable; safe default)
- **Pricing:** free: free
- **License:** MIT (MIT, Apache, ISC, BSD or Unlicense: fine for commercial use with the notice kept)
- **GitHub stars:** 343,216 (as of 2026-12-24)
- **Website:** https://github.com/obra/superpowers
- **Repository:** https://github.com/obra/superpowers
- **Works on:** new work and existing work
- **Gives you:** A process: plan, tests, reviews
- **Needs:** nothing beyond the agent
- **Context cost:** 600 to 5,000 tokens to load, depending on the skill you pick, plus any reference files
- **Added:** 2026-12-24 · **Source:** Instagram reel (reel DeumR-AE7Xy)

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

Install only the one you need: `/plugin install superpowers@claude-plugins-official`

- `brainstorming`: Works out what to build before anything is made. (4,400 tokens)
- `writing-plans`: Turns a spec into a step-by-step plan before touching code. (2,600 tokens)
- `executing-plans`: Carries out a written plan in the current session. (5,000 tokens)
- `subagent-driven-development`: Carries out a plan with a fresh subagent per task. (5,000 tokens)
- `test-driven-development`: Writes the failing test first. (2,400 tokens)
- `systematic-debugging`: Finds the cause of a bug before proposing a fix. (2,400 tokens)
- `requesting-code-review`: Has finished work reviewed before merging. (600 tokens)
- `verification-before-completion`: Runs the checks before claiming something is done. (900 tokens)
- `writing-skills`: Creates and tests new skills. (4,200 tokens)

## Choose something else when

- [Matt Pocock Skills (mattpocock/skills)](https://design.oryks.org/items/mattpocock-skills.md): you want to choose small skills one by one
- [Agent Skills (addyosmani/agent-skills)](https://design.oryks.org/items/addyosmani-agent-skills.md): you want coverage up to launch and security
- [Karpathy-Inspired Guidelines (andrej-karpathy-skills)](https://design.oryks.org/items/andrej-karpathy-skills.md): you want a few rules, not a process

## Jobs it is a candidate for

- [Give the agent a way of working](https://design.oryks.org/jobs/coding-process.md)

---
From The Design Shelf (https://design.oryks.org/#item=superpowers). Full catalog: https://design.oryks.org/catalog.json
