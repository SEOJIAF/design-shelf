# Use fewer tokens or write less code

For requests like: "the agent over-builds", "too expensive", "huge diffs".

Listed by fit, not popularity. Compare each "Pick when" with this case and take the closest one that passes your stack, price, license and needs. "Default" is the pick when nothing else is closer.

## 1. Ponytail

- **Pick when:** It writes too much code
- **What it does:** Makes a coding agent find the smallest change that fully solves the task and reply briefly. Also has skills to review a change or audit a whole repo for bugs, bloat and code to delete.
- **Skip when:** You want detailed scaffolding or a full development process.
- **Facts:** Agent skill; free; MIT; established; about 900 tokens to load
- **Install:** `npx skills add DietrichGebert/ponytail`
- **Card:** https://design.oryks.org/items/ponytail.md

## 2. Caveman

- **Pick when:** Replies and tool output are too long
- **What it does:** Cuts tokens by making an agent answer in very few words while keeping the technical facts. An optional local proxy also shrinks tool output.
- **Skip when:** You want explained answers, or your policy forbids a proxy or usage tracking.
- **Facts:** Agent skill; freemium; Apache-2.0; established; about 1,200 tokens to load
- **Install:** `npx skills add JuliusBrussee/caveman -g`
- **Card:** https://design.oryks.org/items/caveman.md

## 3. Graphify

- **Pick when:** It spends its tokens exploring a big codebase
- **What it does:** Turns a codebase and its docs into a knowledge graph that a coding agent can query.
- **Skip when:** Your project is small, or its docs must not reach a model provider.
- **Facts:** Tool; Python, CLI and agent skill (Claude Code, Cursor, Codex, Gemini CLI); freemium; Apache-2.0; established
- **Install:** `uv tool install graphifyy`
- **Card:** https://design.oryks.org/items/graphify.md

## 4. Karpathy-Inspired Guidelines (andrej-karpathy-skills)

- **Pick when:** You want a few fixed rules and nothing to manage
- **What it does:** One short set of coding rules based on Andrej Karpathy's notes on how LLMs go wrong: think first, keep it simple, change only what is needed, and define what done means.
- **Skip when:** You need a skill for a specific task, or a project that is still updated.
- **Facts:** Agent skill; free; MIT (claimed in README; no license file) (unclear); established; about 600 tokens to load
- **Install:** `npx skills add multica-ai/andrej-karpathy-skills`
- **Card:** https://design.oryks.org/items/andrej-karpathy-skills.md

---
Read the card of your pick before you recommend it: it has the caveats. Checked 2026-12-25. All jobs: https://design.oryks.org/jobs.json
