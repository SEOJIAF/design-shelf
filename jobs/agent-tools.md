# Work with agents in an app or team

"Text" is the skill itself, to read without installing. Best fit first: take the closest line that suits your stack, price and license. More on any of them: https://design.oryks.org/items/<name>.md, with the name in `code`.

1. **Graphify** (`graphify`): Map a large or unfamiliar codebase. freemium, permissive, established.
2. **Amoeba** (`amoeba`): A shared macOS editor for Claude Code or Codex. free, license: proprietary, early.
3. **Stashbase CLI** (`stashbase-cli`): Limit which files, sites and keys an agent can reach. freemium, permissive, early.
4. **Stashbase Skills** (`stashbase-skills`): You use the Stashbase CLI and want the agent to write its access rules. free, permissive, early, 4,200 tokens. [Text](https://raw.githubusercontent.com/stashbase/skills/main/skills/stashbase-profiles/SKILL.md)

## Details

For requests like: "multiplayer AI editor", "understand this codebase", "limit what the agent can access".

### 1. Graphify

- **Pick when:** Map a large or unfamiliar codebase
- **What it does:** Turns a codebase and its docs into a knowledge graph that a coding agent can query.
- **Skip when:** Your project is small, or its docs must not reach a model provider.
- **Facts:** Tool; Python, CLI and agent skill (Claude Code, Cursor, Codex, Gemini CLI); freemium; Apache-2.0; established
- **Its agent skill:** https://raw.githubusercontent.com/Graphify-Labs/graphify/v8/skills/graphify/SKILL.md (8 reference files on its page)
- **Install:** `uv tool install graphifyy`
- **Page:** https://design.oryks.org/items/graphify.md

### 2. Amoeba

- **Pick when:** A shared macOS editor for Claude Code or Codex
- **What it does:** Multiplayer AI IDE for macOS (Claude Code / Codex) co-founded by @bendoescareer (creator of DhHOqdAOpnu).
- **Skip when:** You are on Windows or Linux, or need a library.
- **Facts:** Tool; macOS app; free; Proprietary (proprietary); early
- **Page:** https://design.oryks.org/items/amoeba.md

### 3. Stashbase CLI

- **Pick when:** Limit which files, sites and keys an agent can reach
- **What it does:** Runs Claude Code, Codex and other coding agents in a sandbox, with one profile for the files, sites, keys and MCP tools they may use. The agent gets placeholders for the keys you set up in the profile. Ready-made profiles for GitHub, Stripe, Linear and more are in stashbase/agent-profiles.
- **Skip when:** You use an Intel Mac, or need the isolation of a full virtual machine on your own computer.
- **Facts:** Tool; CLI (macOS on Apple silicon, Linux x64, Windows through WSL2); freemium; Apache-2.0; early
- **Install:** `curl -fsSL https://stashbase.dev/cli/install.sh | bash`
- **Page:** https://design.oryks.org/items/stashbase-cli.md

### 4. Stashbase Skills

- **Pick when:** You use the Stashbase CLI and want the agent to write its access rules
- **What it does:** Two skills for the Stashbase CLI. One writes an access profile from a plain request, such as read-only access to Stripe customers. The other checks an existing profile for outdated or overly broad rules.
- **Skip when:** You do not use the Stashbase CLI, or a ready-made profile already covers the job.
- **Facts:** Agent skill; free; MIT; early; about 4,200 tokens to load
- **Needs:** The Stashbase CLI to check and run the profiles
- **Read without installing:** https://raw.githubusercontent.com/stashbase/skills/main/skills/stashbase-profiles/SKILL.md (1 reference files on its page)
- **Install:** `npx skills add stashbase/skills`
- **Page:** https://design.oryks.org/items/stashbase-skills.md

---
Read the page of your pick before you recommend it: it has the caveats. Checked 2027-01-02. All jobs: https://design.oryks.org/jobs.json
