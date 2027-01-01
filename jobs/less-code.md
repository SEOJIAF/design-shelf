# Use fewer tokens or write less code

"Text" is the skill itself, to read without installing. Best fit first: take the closest line that suits your stack, price and license. More on any of them: https://design.oryks.org/items/<name>.md, with the name in `code`.

1. **Ponytail** (`ponytail`): It writes too much code. free, permissive, established, 900 tokens. [Text](https://raw.githubusercontent.com/DietrichGebert/ponytail/main/skills/ponytail/SKILL.md)
2. **Caveman** (`caveman`): Replies and tool output are too long. freemium, permissive, established, 1,200 tokens. [Text](https://raw.githubusercontent.com/JuliusBrussee/caveman/main/skills/caveman/SKILL.md)
3. **Graphify** (`graphify`): It spends its tokens exploring a big codebase. freemium, permissive, established.
4. **Karpathy-Inspired Guidelines (andrej-karpathy-skills)** (`andrej-karpathy-skills`): You want a few fixed rules and nothing to manage. free, license: unclear, established, 600 tokens. [Text](https://raw.githubusercontent.com/multica-ai/andrej-karpathy-skills/main/skills/karpathy-guidelines/SKILL.md)

## Details

For requests like: "the agent over-builds", "too expensive", "huge diffs".

### 1. Ponytail

- **Pick when:** It writes too much code
- **What it does:** Makes a coding agent find the smallest change that fully solves the task and reply briefly. Also has skills to review a change or audit a whole repo for bugs, bloat and code to delete.
- **Skip when:** You want detailed scaffolding or a full development process.
- **Facts:** Agent skill; free; MIT; established; about 900 tokens to load
- **Read without installing:** https://raw.githubusercontent.com/DietrichGebert/ponytail/main/skills/ponytail/SKILL.md
- **Install:** `npx skills add DietrichGebert/ponytail`
- **Page:** https://design.oryks.org/items/ponytail.md

### 2. Caveman

- **Pick when:** Replies and tool output are too long
- **What it does:** Cuts tokens by making an agent answer in very few words while keeping the technical facts. An optional local proxy also shrinks tool output.
- **Skip when:** You want explained answers, or your policy forbids a proxy or usage tracking.
- **Facts:** Agent skill; freemium; Apache-2.0; established; about 1,200 tokens to load
- **Read without installing:** https://raw.githubusercontent.com/JuliusBrussee/caveman/main/skills/caveman/SKILL.md
- **Install:** `npx skills add JuliusBrussee/caveman -g`
- **Page:** https://design.oryks.org/items/caveman.md

### 3. Graphify

- **Pick when:** It spends its tokens exploring a big codebase
- **What it does:** Turns a codebase and its docs into a knowledge graph that a coding agent can query.
- **Skip when:** Your project is small, or its docs must not reach a model provider.
- **Facts:** Tool; Python, CLI and agent skill (Claude Code, Cursor, Codex, Gemini CLI); freemium; Apache-2.0; established
- **Its agent skill:** https://raw.githubusercontent.com/Graphify-Labs/graphify/v8/skills/graphify/SKILL.md (8 reference files on its page)
- **Install:** `uv tool install graphifyy`
- **Page:** https://design.oryks.org/items/graphify.md

### 4. Karpathy-Inspired Guidelines (andrej-karpathy-skills)

- **Pick when:** You want a few fixed rules and nothing to manage
- **What it does:** One short set of coding rules based on Andrej Karpathy's notes on how LLMs go wrong: think first, keep it simple, change only what is needed, and define what done means.
- **Skip when:** You need a skill for a specific task, or a project that is still updated.
- **Facts:** Agent skill; free; MIT (claimed in README; no license file) (unclear); established; about 600 tokens to load
- **Read without installing:** https://raw.githubusercontent.com/multica-ai/andrej-karpathy-skills/main/skills/karpathy-guidelines/SKILL.md
- **Install:** `npx skills add multica-ai/andrej-karpathy-skills`
- **Page:** https://design.oryks.org/items/andrej-karpathy-skills.md

---
Read the page of your pick before you recommend it: it has the caveats. Checked 2027-01-01. All jobs: https://design.oryks.org/jobs.json
