# Stop it looking AI-made

Same page as https://design.oryks.org/jobs/unslop.md

"Text" is the skill itself, to read without installing. Best fit first: take the closest line that suits your stack, price and license. More on any of them: https://design.oryks.org/items/<name>.md, with the name in `code`.

1. **Unslop** (`unslop`): Default: full redesign pass that keeps your content. free, license: conditions, growing, 8,400 tokens. [Text](https://raw.githubusercontent.com/heydamir/unslop/main/skills/unslop/SKILL.md)
2. **baseline-ui** (`baseline-ui`): Quick and cheap, for a mild case. free, permissive, growing, 900 tokens. [Text](https://raw.githubusercontent.com/ibelick/skills/main/skills/baseline-ui/SKILL.md)
3. **charles-unslop** (`charles-unslop`): You want bolder deletion and one memorable moment. free, permissive, early, 5,700 tokens. [Text](https://raw.githubusercontent.com/LemonFace0309/charles-skills/main/skills/design/charles-unslop/SKILL.md)
4. **Taste Skill (Leonxlnx/taste-skill)** (`taste-skill-leonxlnx-taste-skill`): The page can be rebuilt from scratch. free, permissive, established, 1,500 tokens. [Text](https://raw.githubusercontent.com/Leonxlnx/taste-skill/main/skills/taste-skill/SKILL.md)
5. **/impeccable bolder** (`impeccable-bolder`): It is bland rather than sloppy. free, permissive, established. [Text](https://raw.githubusercontent.com/pbakaus/impeccable/main/plugin/skills/impeccable/reference/bolder.md)
6. **antialgorithm** (`antialgorithm`): The idea itself is too average, not just the styling. free, permissive, early, 2,500 tokens. [Text](https://raw.githubusercontent.com/mankidev/antialgorithm/main/SKILL.md)
7. **Anti Web Slop** (`anti-web-slop`): The site is online and you want a free score and fix prompts first. freemium, license: proprietary, early.

Wrong job? If it already looks designed: [Polish a UI that works](https://design.oryks.org/jobs/polish.md).

## Details

For requests like: "looks vibe-coded", "remove the AI look", "too generic".

### 1. Unslop

- **Pick when:** Default: full redesign pass that keeps your content
- **What it does:** Redesigns a screen that looks AI-made. Lists the tells, sets a direction from the product, then fixes spacing, colour, icons, copy, type, layout, details, visuals and motion in nine passes. Features, content and section order stay.
- **Skip when:** There is no UI yet, or the screen is already well designed and needs a final polish.
- **Facts:** Agent skill; free; CC-BY-4.0 (conditions); growing; about 8,400 tokens to load
- **Needs:** Playwright and Chromium for live URLs; ffmpeg for the story video
- **Read without installing:** https://raw.githubusercontent.com/heydamir/unslop/main/skills/unslop/SKILL.md (7 reference files on its page)
- **Install:** `npx skills add heydamir/unslop`
- **Page:** https://design.oryks.org/items/unslop.md

### 2. baseline-ui (from ibelick Skills)

- **Pick when:** Quick and cheap, for a mild case
- **What it does:** Quick cleanup of spacing, hierarchy, type and small layout issues. The smallest polish skill on the shelf.
- **Facts:** Agent skill; free; MIT; growing; about 900 tokens to load
- **Read without installing:** https://raw.githubusercontent.com/ibelick/skills/main/skills/baseline-ui/SKILL.md
- **Install:** `npx skills add ibelick/skills --skill baseline-ui`
- **Page:** https://design.oryks.org/items/baseline-ui.md

### 3. charles-unslop (from Charles Skills)

- **Pick when:** You want bolder deletion and one memorable moment
- **What it does:** Turns AI-looking UI into a designed one: audits the tells, deletes before restyling, then adds one moment only that product could have.
- **Facts:** Agent skill; free; MIT; early; about 5,700 tokens to load
- **Read without installing:** https://raw.githubusercontent.com/LemonFace0309/charles-skills/main/skills/design/charles-unslop/SKILL.md (5 reference files on its page)
- **Install:** `npx skills add LemonFace0309/charles-skills --skill charles-unslop`
- **Page:** https://design.oryks.org/items/charles-unslop.md

### 4. Taste Skill (Leonxlnx/taste-skill)

- **Pick when:** The page can be rebuilt from scratch
- **What it does:** Designs and builds a whole website from a brief: picks a layout direction, writes plain copy, builds the sections, then checks the page in a real browser at phone and desktop size.
- **Skip when:** The design is fine and only needs small fixes, or the content and section order must stay as they are.
- **Facts:** Agent skill; free; MIT; established; about 1,500 tokens to load
- **Needs:** Node 22+; Chrome or Edge for the visual check
- **Read without installing:** https://raw.githubusercontent.com/Leonxlnx/taste-skill/main/skills/taste-skill/SKILL.md (42 reference files on its page)
- **Install:** `npx skills add Leonxlnx/taste-skill --skill design-taste-frontend`
- **Page:** https://design.oryks.org/items/taste-skill-leonxlnx-taste-skill.md

### 5. /impeccable bolder

- **Pick when:** It is bland rather than sloppy
- **What it does:** Pushes a safe or bland design further.
- **Facts:** Agent skill; free; Apache-2.0; established
- **Read without installing:** https://raw.githubusercontent.com/pbakaus/impeccable/main/plugin/skills/impeccable/SKILL.md then https://raw.githubusercontent.com/pbakaus/impeccable/main/plugin/skills/impeccable/reference/bolder.md (1 reference files on its page)
- **Install:** `npx impeccable install`, then `/impeccable bolder`
- **Page:** https://design.oryks.org/items/impeccable-bolder.md

### 6. antialgorithm

- **Pick when:** The idea itself is too average, not just the styling
- **What it does:** Makes the agent name its most average idea first, then move away from it for a reason taken from the project. Works for names, copy, stories, posters and UI.
- **Skip when:** The look or wording is already decided, or you want the plain, standard version.
- **Facts:** Agent skill; free; MIT; early; about 2,500 tokens to load
- **Needs:** Python 3 for its scripts; numpy, Pillow and rsvg-convert or cairosvg for the SVG check
- **Read without installing:** https://raw.githubusercontent.com/mankidev/antialgorithm/main/SKILL.md (1 reference files on its page)
- **Install:** `npx skills add mankidev/antialgorithm`
- **Page:** https://design.oryks.org/items/antialgorithm.md

### 7. Anti Web Slop

- **Pick when:** The site is online and you want a free score and fix prompts first
- **What it does:** Paste a public URL and get a score for how AI-made the page looks, what gives it away, and a prompt for each fix. Also has a hand-picked library of websites and sections, each with a prompt to build it.
- **Skip when:** The page is private or behind a login, or you want a free skill that makes the changes itself.
- **Facts:** Tool; Web app and MCP server; freemium; Proprietary (the separate Editor is MIT) (proprietary); early
- **Page:** https://design.oryks.org/items/anti-web-slop.md

---
Read the page of your pick before you recommend it: it has the caveats. Checked 2027-01-01. All jobs: https://design.oryks.org/jobs.json
