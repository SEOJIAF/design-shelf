# Review a design or flow

Same page as https://design.oryks.org/jobs/ux-review.md

"Text" is the skill itself, to read without installing. Best fit first: take the closest line that suits your stack, price and license. More on any of them: https://design.oryks.org/items/<name>.md, with the name in `code`.

1. **better-interface** (`better-interface`): Default: one ranked report across every craft. free, permissive, growing, 2,000 tokens. [Text](https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/better-interface/SKILL.md)
2. **interface-review** (`interface-review`): Review only what a branch or pull request changed. free, permissive, growing, 2,500 tokens. [Text](https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/interface-review/SKILL.md)
3. **Charles Skills (charles-design-laws)** (`charles-skills-charles-design-laws`): A flow confuses people. free, permissive, early, 6,500 tokens. [Text](https://raw.githubusercontent.com/LemonFace0309/charles-skills/main/skills/drops/charles-design-laws/SKILL.md)
4. **/impeccable critique** (`impeccable-critique`): You want a score to track. free, permissive, established. [Text](https://raw.githubusercontent.com/pbakaus/impeccable/main/plugin/skills/impeccable/reference/critique.md)
5. **apple-design-skill (dickwu)** (`apple-design-skill-dickwu`): Judge it by Apple's guidelines. free, permissive, growing, 8,600 tokens. [Text](https://raw.githubusercontent.com/dickwu/apple-design-skill/main/SKILL.md)
6. **improve-ui** (`improve-ui`): You want fix plans for another agent. free, permissive, growing, 2,000 tokens. [Text](https://raw.githubusercontent.com/ibelick/skills/main/skills/improve-ui/SKILL.md)
7. **Laws of UX** (`laws-of-ux`): You need principles to back up a decision. free, license: proprietary, established.
8. **ux-heuristics** (`ux-heuristics`): A scored usability audit after Krug and Nielsen. free, permissive, established, 5,500 tokens. [Text](https://raw.githubusercontent.com/wondelai/skills/main/ux-heuristics/SKILL.md)

Wrong job? If only accessibility matters: [Make it accessible](https://design.oryks.org/jobs/accessibility.md).

## Details

For requests like: "critique this page", "users get lost", "review the UI in this PR".

### 1. better-interface (from Jakub Krehel Skills)

- **Pick when:** Default: one ranked report across every craft
- **What it does:** Reviews a whole screen or flow across accessibility, layout, writing, type, colour, polish and motion, and returns one ranked report.
- **Facts:** Agent skill; free; MIT; growing; about 2,000 tokens to load
- **Read without installing:** https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/better-interface/SKILL.md (1 reference files on its page)
- **Install:** `npx skills add jakubkrehel/skills --skill better-interface`
- **Page:** https://design.oryks.org/items/better-interface.md

### 2. interface-review (from Jakub Krehel Skills)

- **Pick when:** Review only what a branch or pull request changed
- **What it does:** Reviews a branch, pull request or uncommitted change for interface problems it introduced.
- **Facts:** Agent skill; free; MIT; growing; about 2,500 tokens to load
- **Read without installing:** https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/interface-review/SKILL.md (2 reference files on its page)
- **Install:** `npx skills add jakubkrehel/skills --skill interface-review`
- **Page:** https://design.oryks.org/items/interface-review.md

### 3. Charles Skills (charles-design-laws)

- **Pick when:** A flow confuses people
- **What it does:** Turns 20 design laws into one procedure for designing or reviewing a screen or flow: cut, take work off people, group, point to one thing, carry people to the end, polish. Each law says what to build and how to check it.
- **Skip when:** It works well but looks generic, or you want visual art direction.
- **Facts:** Agent skill; free; MIT; early; about 6,500 tokens to load
- **Read without installing:** https://raw.githubusercontent.com/LemonFace0309/charles-skills/main/skills/drops/charles-design-laws/SKILL.md
- **Install:** `npx skills add LemonFace0309/charles-skills --skill charles-design-laws`
- **Page:** https://design.oryks.org/items/charles-skills-charles-design-laws.md

### 4. /impeccable critique

- **Pick when:** You want a score to track
- **What it does:** Design review with a score.
- **Facts:** Agent skill; free; Apache-2.0; established
- **Read without installing:** https://raw.githubusercontent.com/pbakaus/impeccable/main/plugin/skills/impeccable/SKILL.md then https://raw.githubusercontent.com/pbakaus/impeccable/main/plugin/skills/impeccable/reference/critique.md (1 reference files on its page)
- **Install:** `npx impeccable install`, then `/impeccable critique`
- **Page:** https://design.oryks.org/items/impeccable-critique.md

### 5. apple-design-skill (dickwu)

- **Pick when:** Judge it by Apple's guidelines
- **What it does:** Reviews and improves iOS, macOS and cross-platform UI against 123 pages of Apple's Human Interface Guidelines, from code, screenshots, wireframes or Figma. Also builds new Apple-style HTML and CSS screens.
- **Skip when:** You only want fluid motion on the web, or a page that looks like apple.com.
- **Facts:** Agent skill; free; MIT; growing; about 8,600 tokens to load
- **Read without installing:** https://raw.githubusercontent.com/dickwu/apple-design-skill/main/SKILL.md (131 reference files on its page)
- **Install:** `npx skills add dickwu/apple-design-skill`
- **Page:** https://design.oryks.org/items/apple-design-skill-dickwu.md

### 6. improve-ui (from ibelick Skills)

- **Pick when:** You want fix plans for another agent
- **What it does:** Checks a product surface against its own design rules and writes fix plans for another agent. Does not edit code.
- **Facts:** Agent skill; free; MIT; growing; about 2,000 tokens to load
- **Read without installing:** https://raw.githubusercontent.com/ibelick/skills/main/skills/improve-ui/SKILL.md (1 reference files on its page)
- **Install:** `npx skills add ibelick/skills --skill improve-ui`
- **Page:** https://design.oryks.org/items/improve-ui.md

### 7. Laws of UX

- **Pick when:** You need principles to back up a decision
- **What it does:** Jon Yablonski's collection of UX psychology principles; credited by charles-skills.
- **Skip when:** You need visual inspiration or code.
- **Facts:** Reference; Website (browse only); free; Reference site (proprietary); established
- **Page:** https://design.oryks.org/items/laws-of-ux.md

### 8. ux-heuristics (from Wondel.ai Skills)

- **Pick when:** A scored usability audit after Krug and Nielsen
- **What it does:** Audits an interface for usability and ranks the problems, after Krug and Nielsen.
- **Facts:** Agent skill; free; MIT; established; about 5,500 tokens to load
- **Read without installing:** https://raw.githubusercontent.com/wondelai/skills/main/ux-heuristics/SKILL.md (7 reference files on its page)
- **Install:** `npx skills add wondelai/skills --skill ux-heuristics`
- **Page:** https://design.oryks.org/items/ux-heuristics.md

---
Read the page of your pick before you recommend it: it has the caveats. Checked 2027-01-01. All jobs: https://design.oryks.org/jobs.json
