# Review a design or flow

For requests like: "critique this page", "users get lost", "review the UI in this PR".

Wrong job? If only accessibility matters: [Make it accessible](https://design.oryks.org/jobs/accessibility.md).

Listed by fit, not popularity. Compare each "Pick when" with this case and take the closest one that passes your stack, price, license and needs. "Default" is the pick when nothing else is closer.

## 1. better-interface (from Jakub Krehel Skills)

- **Pick when:** Default: one ranked report across every craft
- **What it does:** Reviews a whole screen or flow across accessibility, layout, writing, type, colour, polish and motion, and returns one ranked report.
- **Facts:** Agent skill; free; MIT; growing; about 2,000 tokens to load
- **Install:** `npx skills add jakubkrehel/skills --skill better-interface`
- **Card:** https://design.oryks.org/items/jakubkrehel-skills.md (covers the whole pack)

## 2. interface-review (from Jakub Krehel Skills)

- **Pick when:** Review only what a branch or pull request changed
- **What it does:** Reviews a branch, pull request or uncommitted change for interface problems it introduced.
- **Facts:** Agent skill; free; MIT; growing; about 2,500 tokens to load
- **Install:** `npx skills add jakubkrehel/skills --skill interface-review`
- **Card:** https://design.oryks.org/items/jakubkrehel-skills.md (covers the whole pack)

## 3. Charles Skills (charles-design-laws)

- **Pick when:** A flow confuses people
- **What it does:** Turns 20 design laws into one procedure for designing or reviewing a screen or flow: cut, take work off people, group, point to one thing, carry people to the end, polish. Each law says what to build and how to check it.
- **Skip when:** It works well but looks generic, or you want visual art direction.
- **Facts:** Agent skill; free; MIT; early; about 6,500 tokens to load
- **Install:** `npx skills add LemonFace0309/charles-skills --skill charles-design-laws`
- **Card:** https://design.oryks.org/items/charles-skills-charles-design-laws.md

## 4. /impeccable critique

- **Pick when:** You want a score to track
- **What it does:** Design review with a score.
- **Facts:** Agent skill; free; Apache-2.0; established
- **Install:** `npx impeccable install`, then `/impeccable critique`
- **Card:** https://design.oryks.org/items/impeccable.md

## 5. apple-design-skill (dickwu)

- **Pick when:** Judge it by Apple's guidelines
- **What it does:** Reviews and improves iOS, macOS and cross-platform UI against 123 pages of Apple's Human Interface Guidelines, from code, screenshots, wireframes or Figma. Also builds new Apple-style HTML and CSS screens.
- **Skip when:** You only want fluid motion on the web, or a page that looks like apple.com.
- **Facts:** Agent skill; free; MIT; growing; about 8,600 tokens to load
- **Install:** `npx skills add dickwu/apple-design-skill`
- **Card:** https://design.oryks.org/items/apple-design-skill-dickwu.md

## 6. improve-ui (from ibelick Skills)

- **Pick when:** You want fix plans for another agent
- **What it does:** Checks a product surface against its own design rules and writes fix plans for another agent. Does not edit code.
- **Facts:** Agent skill; free; MIT; growing; about 2,000 tokens to load
- **Install:** `npx skills add ibelick/skills --skill improve-ui`
- **Card:** https://design.oryks.org/items/ibelick-skills.md (covers the whole pack)

## 7. Laws of UX

- **Pick when:** You need principles to back up a decision
- **What it does:** Jon Yablonski's collection of UX psychology principles; credited by charles-skills.
- **Skip when:** You need visual inspiration or code.
- **Facts:** Reference; Website (browse only); free; Reference site (proprietary); established
- **Card:** https://design.oryks.org/items/laws-of-ux.md

## 8. ux-heuristics (from Wondel.ai Skills)

- **Pick when:** A scored usability audit after Krug and Nielsen
- **What it does:** Audits an interface for usability and ranks the problems, after Krug and Nielsen.
- **Facts:** Agent skill; free; MIT; established; about 5,500 tokens to load
- **Install:** `npx skills add wondelai/skills --skill ux-heuristics`
- **Card:** https://design.oryks.org/items/wondelai-skills.md (covers the whole pack)

---
Read the card of your pick before you recommend it: it has the caveats. Checked 2026-12-31. All jobs: https://design.oryks.org/jobs.json
