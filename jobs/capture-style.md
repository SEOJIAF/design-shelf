# Turn a look into rules agents follow

"Text" is the skill itself, to read without installing. Best fit first: take the closest line that suits your stack, price and license. More on any of them: https://design.oryks.org/items/<name>.md, with the name in `code`.

1. **create-design-md** (`create-design-md`): Default: a DESIGN.md from an existing repo or site. free, permissive, growing, 4,100 tokens. [Text](https://raw.githubusercontent.com/ibelick/skills/main/skills/create-design-md/SKILL.md)
2. **/impeccable document** (`impeccable-document`): You already use Impeccable. free, permissive, established. [Text](https://raw.githubusercontent.com/pbakaus/impeccable/main/plugin/skills/impeccable/reference/document.md)
3. **extract-taste** (`extract-taste`): The source is an image, video or app and you want it as code. free, permissive, growing, 3,500 tokens. [Text](https://raw.githubusercontent.com/ibelick/skills/main/skills/extract-taste/SKILL.md)
4. **charles-extract-aesthetic** (`charles-extract-aesthetic`): You have several examples of one style and want new pieces in it. free, permissive, early, 8,200 tokens. [Text](https://raw.githubusercontent.com/LemonFace0309/charles-skills/main/skills/design/charles-extract-aesthetic/SKILL.md)
5. **Interface Design** (`interface-design`): It is an app that grows over many sessions. free, permissive, growing, 7,400 tokens. [Text](https://raw.githubusercontent.com/Dammyjay93/interface-design/main/.claude/skills/interface-design/SKILL.md)
6. **ai-design-vault** (`ai-design-vault`): You want rules enforced by hooks across the project. free, permissive, early. [Text](https://raw.githubusercontent.com/textura-agency/ai-design-vault/main/CLAUDE.md)
7. **learn-taste** (`learn-taste`): You keep correcting the agent and want it to remember. free, permissive, established, 2,300 tokens. [Text](https://raw.githubusercontent.com/emilkowalski/skills/main/skills/learn-taste/SKILL.md)
8. **Refero Styles** (`refero-styles`): You have no look yet and want to pick a ready one. freemium, license: proprietary, growing.

## Details

For requests like: "write a DESIGN.md", "copy the style of this site", "keep every page consistent".

### 1. create-design-md (from ibelick Skills)

- **Pick when:** Default: a DESIGN.md from an existing repo or site
- **What it does:** Writes a DESIGN.md from an existing repo or public website so agents keep to its look.
- **Facts:** Agent skill; free; MIT; growing; about 4,100 tokens to load
- **Read without installing:** https://raw.githubusercontent.com/ibelick/skills/main/skills/create-design-md/SKILL.md
- **Install:** `npx skills add ibelick/skills --skill create-design-md`
- **Page:** https://design.oryks.org/items/create-design-md.md

### 2. /impeccable document

- **Pick when:** You already use Impeccable
- **What it does:** Writes DESIGN.md from existing code.
- **Facts:** Agent skill; free; Apache-2.0; established
- **Read without installing:** https://raw.githubusercontent.com/pbakaus/impeccable/main/plugin/skills/impeccable/SKILL.md then https://raw.githubusercontent.com/pbakaus/impeccable/main/plugin/skills/impeccable/reference/document.md (2 reference files on its page)
- **Install:** `npx impeccable install`, then `/impeccable document`
- **Page:** https://design.oryks.org/items/impeccable-document.md

### 3. extract-taste (from ibelick Skills)

- **Pick when:** The source is an image, video or app and you want it as code
- **What it does:** Turns a reference (site, image, video or app) into a code canvas of its palette, fonts, type scale and key elements.
- **Facts:** Agent skill; free; MIT; growing; about 3,500 tokens to load
- **Read without installing:** https://raw.githubusercontent.com/ibelick/skills/main/skills/extract-taste/SKILL.md (1 reference files on its page)
- **Install:** `npx skills add ibelick/skills --skill extract-taste`
- **Page:** https://design.oryks.org/items/extract-taste.md

### 4. charles-extract-aesthetic (from Charles Skills)

- **Pick when:** You have several examples of one style and want new pieces in it
- **What it does:** Turns examples of a style into a guide an agent can follow to make new pieces in it.
- **Facts:** Agent skill; free; MIT; early; about 8,200 tokens to load
- **Read without installing:** https://raw.githubusercontent.com/LemonFace0309/charles-skills/main/skills/design/charles-extract-aesthetic/SKILL.md (6 reference files on its page)
- **Install:** `npx skills add LemonFace0309/charles-skills --skill charles-extract-aesthetic`
- **Page:** https://design.oryks.org/items/charles-extract-aesthetic.md

### 5. Interface Design

- **Pick when:** It is an app that grows over many sessions
- **What it does:** Designs product UI such as dashboards, admin panels, SaaS tools and settings from the user and their task up. Saves its tokens and decisions in .interface-design/system.md so later sessions stay consistent.
- **Skip when:** It is a landing page, marketing site or campaign.
- **Facts:** Agent skill; free; MIT; growing; about 7,400 tokens to load
- **Read without installing:** https://raw.githubusercontent.com/Dammyjay93/interface-design/main/.claude/skills/interface-design/SKILL.md
- **Install:** `npx skills add https://github.com/dammyjay93/interface-design --skill interface-design`
- **Page:** https://design.oryks.org/items/interface-design.md

### 6. ai-design-vault

- **Pick when:** You want rules enforced by hooks across the project
- **What it does:** Drops a design rulebook into any web project: conventions, path-scoped rules, 13 skills, 4 subagents and hooks. Run /adapt and it fits itself to your framework. Enforces spring motion and three-tier design tokens.
- **Skip when:** Your project uses CSS keyframes, GSAP or a second animation library: its rules forbid them.
- **Facts:** Agent skill; free; Unlicense; early
- **Read without installing:** https://raw.githubusercontent.com/textura-agency/ai-design-vault/main/CLAUDE.md
- **Install:** `git clone https://github.com/textura-agency/ai-design-vault`
- **Page:** https://design.oryks.org/items/ai-design-vault.md

### 7. learn-taste (from Emil Kowalski Skills)

- **Pick when:** You keep correcting the agent and want it to remember
- **What it does:** Turns the design corrections from a session into lasting rules in DESIGN.md, a skill or a lint check.
- **Facts:** Agent skill; free; MIT; established; about 2,300 tokens to load
- **Read without installing:** https://raw.githubusercontent.com/emilkowalski/skills/main/skills/learn-taste/SKILL.md
- **Install:** `npx skills@latest add emilkowalski/skills --skill learn-taste`
- **Page:** https://design.oryks.org/items/learn-taste.md

### 8. Refero Styles

- **Pick when:** You have no look yet and want to pick a ready one
- **What it does:** Curated Beta library of 2,000+ pre-extracted website design styles exportable as DESIGN.md, Tailwind v4, CSS variables, and design tokens.
- **Skip when:** You need component code.
- **Facts:** Reference; Website (browse only); freemium; Proprietary platform (free browsing/copying of styles) (proprietary); growing
- **Page:** https://design.oryks.org/items/refero-styles.md

---
Read the page of your pick before you recommend it: it has the caveats. Checked 2027-01-02. All jobs: https://design.oryks.org/jobs.json
