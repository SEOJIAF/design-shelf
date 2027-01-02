# Give the agent a way of working

"Text" is the skill itself, to read without installing. Best fit first: take the closest line that suits your stack, price and license. More on any of them: https://design.oryks.org/items/<name>.md, with the name in `code`.

1. **Superpowers (obra/superpowers)** (`superpowers`): One enforced process from idea to merge. free, permissive, established, 600+ tokens.
2. **Matt Pocock Skills (mattpocock/skills)** (`mattpocock-skills`): You pick small practices when you need them. free, permissive, established, 300+ tokens.
3. **Agent Skills (addyosmani/agent-skills)** (`addyosmani-agent-skills`): Security, performance and launch checklists. free, permissive, established, 2,000+ tokens.
4. **Karpathy-Inspired Guidelines (andrej-karpathy-skills)** (`andrej-karpathy-skills`): A few rules, for about 600 tokens. free, license: unclear, established, 600 tokens. [Text](https://raw.githubusercontent.com/multica-ai/andrej-karpathy-skills/main/skills/karpathy-guidelines/SKILL.md)

Wrong job? If it does too much rather than too little: [Use fewer tokens or write less code](https://design.oryks.org/jobs/less-code.md).

## Details

For requests like: "plan before coding", "test-first", "review my code".

### 1. Superpowers (obra/superpowers)

- **Pick when:** One enforced process from idea to merge
- **What it does:** Plugin that takes an agent through a full process: work out the idea, write a plan, build test-first, debug by cause, get a review, and prove it works before saying it is done. Its skills start by themselves.
- **Skip when:** You mostly make quick edits, or want to pick single practices.
- **Facts:** Agent skill; free; MIT; established; 600 to 5,000 tokens to load, depending on the skill you pick
- **Install:** `/plugin install superpowers@claude-plugins-official`
- **Page:** https://design.oryks.org/items/superpowers.md

### 2. Matt Pocock Skills (mattpocock/skills)

- **Pick when:** You pick small practices when you need them
- **What it does:** Pack of small engineering skills you call when you need them: question a plan, write a spec, split tickets, test first, find hard bugs, review code, improve architecture and hand work over.
- **Skip when:** You want one process that runs by itself, or visual design help.
- **Facts:** Agent skill; free; MIT; established; 300 to 2,700 tokens to load, depending on the skill you pick
- **Install:** `npx skills@latest add mattpocock/skills`
- **Page:** https://design.oryks.org/items/mattpocock-skills.md

### 3. Agent Skills (addyosmani/agent-skills)

- **Pick when:** Security, performance and launch checklists
- **What it does:** 26 engineering skills that cover a project from idea to launch: spec, plan, build, frontend, accessibility, testing, review, security, performance, deployment and monitoring. Each ends with proof that the work is done.
- **Skip when:** You only need visual design help.
- **Facts:** Agent skill; free; MIT; established; 2,000 to 5,400 tokens to load, depending on the skill you pick
- **Needs:** The Chrome DevTools MCP server for its browser skill
- **Install:** `npx skills add addyosmani/agent-skills`
- **Page:** https://design.oryks.org/items/addyosmani-agent-skills.md

### 4. Karpathy-Inspired Guidelines (andrej-karpathy-skills)

- **Pick when:** A few rules, for about 600 tokens
- **What it does:** One short set of coding rules based on Andrej Karpathy's notes on how LLMs go wrong: think first, keep it simple, change only what is needed, and define what done means.
- **Skip when:** You need a skill for a specific task, or a project that is still updated.
- **Facts:** Agent skill; free; MIT (claimed in README; no license file) (unclear); established; about 600 tokens to load
- **Read without installing:** https://raw.githubusercontent.com/multica-ai/andrej-karpathy-skills/main/skills/karpathy-guidelines/SKILL.md
- **Install:** `npx skills add multica-ai/andrej-karpathy-skills`
- **Page:** https://design.oryks.org/items/andrej-karpathy-skills.md

---
Read the page of your pick before you recommend it: it has the caveats. Checked 2027-01-02. All jobs: https://design.oryks.org/jobs.json
