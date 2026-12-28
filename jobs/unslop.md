# Stop it looking AI-made

For requests like: "looks vibe-coded", "remove the AI look", "too generic".

Wrong job? If it already looks designed: [Polish a UI that works](https://design.oryks.org/jobs/polish.md).

Listed by fit, not popularity. Compare each "Pick when" with this case and take the closest one that passes your stack, price, license and needs. "Default" is the pick when nothing else is closer.

## 1. Unslop

- **Pick when:** Default: full redesign pass that keeps your content
- **What it does:** Redesigns a screen that looks AI-made. Lists the tells, sets a direction from the product, then fixes spacing, colour, icons, copy, type, layout, details, visuals and motion in nine passes. Features, content and section order stay.
- **Skip when:** There is no UI yet, or the screen is already well designed and needs a final polish.
- **Facts:** Agent skill; free; CC-BY-4.0 (conditions); growing; about 8,400 tokens to load
- **Needs:** Playwright and Chromium for live URLs; ffmpeg for the story video
- **Install:** `npx skills add heydamir/unslop`
- **Card:** https://design.oryks.org/items/unslop.md

## 2. baseline-ui (from ibelick Skills)

- **Pick when:** Quick and cheap, for a mild case
- **What it does:** Quick cleanup of spacing, hierarchy, type and small layout issues. The smallest polish skill on the shelf.
- **Facts:** Agent skill; free; MIT; growing; about 900 tokens to load
- **Install:** `npx skills add ibelick/skills --skill baseline-ui`
- **Card:** https://design.oryks.org/items/ibelick-skills.md (covers the whole pack)

## 3. charles-unslop (from Charles Skills)

- **Pick when:** You want bolder deletion and one memorable moment
- **What it does:** Turns AI-looking UI into a designed one: audits the tells, deletes before restyling, then adds one moment only that product could have.
- **Facts:** Agent skill; free; MIT; early; about 5,700 tokens to load
- **Install:** `npx skills add LemonFace0309/charles-skills --skill charles-unslop`
- **Card:** https://design.oryks.org/items/charles-skills-charles-design-laws.md (covers the whole pack)

## 4. Taste Skill (Leonxlnx/taste-skill)

- **Pick when:** The page can be rebuilt from scratch
- **What it does:** Designs and builds a whole website from a brief: picks a layout direction, writes plain copy, builds the sections, then checks the page in a real browser at phone and desktop size.
- **Skip when:** The design is fine and only needs small fixes, or the content and section order must stay as they are.
- **Facts:** Agent skill; free; MIT; established; about 1,500 tokens to load
- **Needs:** Node 22+; Chrome or Edge for the visual check
- **Install:** `npx skills add Leonxlnx/taste-skill --skill design-taste-frontend`
- **Card:** https://design.oryks.org/items/taste-skill-leonxlnx-taste-skill.md

## 5. /impeccable bolder

- **Pick when:** It is bland rather than sloppy
- **What it does:** Pushes a safe or bland design further.
- **Facts:** Agent skill; free; Apache-2.0; established
- **Install:** `npx impeccable install`, then `/impeccable bolder`
- **Card:** https://design.oryks.org/items/impeccable.md

## 6. antialgorithm

- **Pick when:** The idea itself is too average, not just the styling
- **What it does:** Makes the agent name its most average idea first, then move away from it for a reason taken from the project. Works for names, copy, stories, posters and UI.
- **Skip when:** The look or wording is already decided, or you want the plain, standard version.
- **Facts:** Agent skill; free; MIT; early; about 2,500 tokens to load
- **Needs:** Python 3 for its scripts; numpy, Pillow and rsvg-convert or cairosvg for the SVG check
- **Install:** `npx skills add mankidev/antialgorithm`
- **Card:** https://design.oryks.org/items/antialgorithm.md

## 7. Anti Web Slop

- **Pick when:** The site is online and you want a free score and fix prompts first
- **What it does:** Paste a public URL and get a score for how AI-made the page looks, what gives it away, and a prompt for each fix. Also has a hand-picked library of websites and sections, each with a prompt to build it.
- **Skip when:** The page is private or behind a login, or you want a free skill that makes the changes itself.
- **Facts:** Tool; Web app and MCP server; freemium; Proprietary (the separate Editor is MIT) (proprietary); early
- **Card:** https://design.oryks.org/items/anti-web-slop.md

---
Read the card of your pick before you recommend it: it has the caveats. Checked 2026-12-28. All jobs: https://design.oryks.org/jobs.json
