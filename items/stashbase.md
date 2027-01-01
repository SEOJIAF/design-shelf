# Stashbase CLI

Same page as https://design.oryks.org/items/stashbase-cli.md

> Runs Claude Code, Codex and other coding agents in a sandbox, with one profile for the files, sites, keys and MCP tools they may use. The agent gets placeholders for the keys you set up in the profile. Ready-made profiles for GitHub, Stripe, Linear and more are in stashbase/agent-profiles.

- **Type:** Tool
- **Framework:** CLI (macOS on Apple silicon, Linux x64, Windows through WSL2)
- **Maturity:** early (new or small; pin versions and expect change)
- **Pricing:** freemium: freemium — running agents on your own machine is free without an account; Pro $25 and Scale $35 per member a month add more cloud sandbox hours, the remote proxy and team features
- **License:** Apache-2.0 (MIT, Apache, ISC, BSD, CC0 or Unlicense: fine for commercial use with the notice kept)
- **GitHub stars:** 18 (as of 2027-01-01)
- **Website:** https://stashbase.dev/
- **Repository:** https://github.com/stashbase/cli
- **Added:** 2026-12-29 · **Source:** User link

## Install

```sh
curl -fsSL https://stashbase.dev/cli/install.sh | bash
```

## Use when

You let a coding agent work on its own and want to limit which files, sites and keys it can reach.

## Avoid when

You use an Intel Mac, or need the isolation of a full virtual machine on your own computer.

## Caveats

Very few users so far. The default sandbox can read every file you can, except what the profile hides, and keys exported in your shell stay visible; the Docker option is stricter. Neither is a virtual machine. Sends usage telemetry for some commands unless you turn it off. No Intel Macs; on Windows, running agents needs WSL2.

## Alternatives

- [Stashbase Skills](https://design.oryks.org/items/stashbase-skills.md): You use the Stashbase CLI and do not want to write its access rules by hand.
- [Amoeba](https://design.oryks.org/items/amoeba.md): You want a multiplayer AI IDE on macOS for Claude Code or Codex.

## Jobs it is a candidate for

- [Work with agents in an app or team](https://design.oryks.org/jobs/agent-tools.md)

---
From The Design Shelf (https://design.oryks.org/#item=stashbase-cli). Full catalog: https://design.oryks.org/catalog.json
