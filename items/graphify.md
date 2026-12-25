# Graphify

> Turns a codebase and its docs into a knowledge graph that a coding agent can query.

- **Type:** Tool
- **Framework:** Python, CLI and agent skill (Claude Code, Cursor, Codex, Gemini CLI)
- **Maturity:** established (widely used and stable; safe default)
- **Pricing:** freemium: freemium — CLI free; hosted $0, Pro $10/mo, Teams $20/seat/mo billed yearly
- **License:** Apache-2.0 (MIT, Apache, ISC, BSD or Unlicense: fine for commercial use with the notice kept)
- **GitHub stars:** 164,608 (as of 2026-12-24)
- **Website:** https://graphify.com
- **Repository:** https://github.com/Graphify-Labs/graphify
- **Added:** 2026-12-24 · **Source:** Instagram reel (reel DeumR-AE7Xy)

## Install

```sh
uv tool install graphifyy
```

## Use when

You want an agent to find its way around a large or unfamiliar codebase.

## Avoid when

Your project is small, or its docs must not reach a model provider.

## Caveats

Docs and images are sent to your model. The package name is graphifyy, with two y's.

## Alternatives

- [Stack Diagram](https://design.oryks.org/items/stack-diagram.md): You need a quick architecture or stack diagram from one sentence.
- [Superpowers (obra/superpowers)](https://design.oryks.org/items/superpowers.md): You are building a larger feature and want one enforced process from idea to merge.

## Jobs it is a candidate for

- [Use fewer tokens or write less code](https://design.oryks.org/jobs/less-code.md)
- [Work with agents in an app or team](https://design.oryks.org/jobs/agent-tools.md)

---
From The Design Shelf (https://design.oryks.org/#item=graphify). Full catalog: https://design.oryks.org/catalog.json
