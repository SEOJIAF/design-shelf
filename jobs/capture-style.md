# Turn a look into rules agents follow

For requests like: "write a DESIGN.md", "copy the style of this site", "keep every page consistent".

Listed by fit, not popularity. Compare each "Pick when" with this case and take the closest one that passes your stack, price, license and needs. "Default" is the pick when nothing else is closer.

## 1. create-design-md (from ibelick Skills)

- **Pick when:** Default: a DESIGN.md from an existing repo or site
- **What it does:** Writes a DESIGN.md from an existing repo or public website so agents keep to its look.
- **Facts:** Agent skill; free; MIT; growing; about 4,100 tokens to load
- **Install:** `npx skills add ibelick/skills --skill create-design-md`
- **Card:** https://design.oryks.org/items/ibelick-skills.md (covers the whole pack)

## 2. /impeccable document

- **Pick when:** You already use Impeccable
- **What it does:** Writes DESIGN.md from existing code.
- **Facts:** Agent skill; free; Apache-2.0; established
- **Install:** `npx impeccable install`, then `/impeccable document`
- **Card:** https://design.oryks.org/items/impeccable.md

## 3. extract-taste (from ibelick Skills)

- **Pick when:** The source is an image, video or app and you want it as code
- **What it does:** Turns a reference (site, image, video or app) into a code canvas of its palette, fonts, type scale and key elements.
- **Facts:** Agent skill; free; MIT; growing; about 3,500 tokens to load
- **Install:** `npx skills add ibelick/skills --skill extract-taste`
- **Card:** https://design.oryks.org/items/ibelick-skills.md (covers the whole pack)

## 4. charles-extract-aesthetic (from Charles Skills)

- **Pick when:** You have several examples of one style and want new pieces in it
- **What it does:** Turns examples of a style into a guide an agent can follow to make new pieces in it.
- **Facts:** Agent skill; free; MIT; early; about 8,200 tokens to load
- **Install:** `npx skills add LemonFace0309/charles-skills --skill charles-extract-aesthetic`
- **Card:** https://design.oryks.org/items/charles-skills-charles-design-laws.md (covers the whole pack)

## 5. Interface Design

- **Pick when:** It is an app that grows over many sessions
- **What it does:** Designs product UI such as dashboards, admin panels, SaaS tools and settings from the user and their task up. Saves its tokens and decisions in .interface-design/system.md so later sessions stay consistent.
- **Skip when:** It is a landing page, marketing site or campaign.
- **Facts:** Agent skill; free; MIT; growing; about 7,400 tokens to load
- **Install:** `npx skills add https://github.com/dammyjay93/interface-design --skill interface-design`
- **Card:** https://design.oryks.org/items/interface-design.md

## 6. ai-design-vault

- **Pick when:** You want rules enforced by hooks across the project
- **What it does:** Drops a design rulebook into any web project: conventions, path-scoped rules, 13 skills, 4 subagents and hooks. Run /adapt and it fits itself to your framework. Enforces spring motion and three-tier design tokens.
- **Skip when:** Your project uses CSS keyframes, GSAP or a second animation library: its rules forbid them.
- **Facts:** Agent skill; free; Unlicense; early
- **Install:** `git clone https://github.com/textura-agency/ai-design-vault`
- **Card:** https://design.oryks.org/items/ai-design-vault.md

## 7. learn-taste (from Emil Kowalski Skills)

- **Pick when:** You keep correcting the agent and want it to remember
- **What it does:** Turns the design corrections from a session into lasting rules in DESIGN.md, a skill or a lint check.
- **Facts:** Agent skill; free; MIT; established; about 2,300 tokens to load
- **Install:** `npx skills@latest add emilkowalski/skills --skill learn-taste`
- **Card:** https://design.oryks.org/items/emil-kowalski-skills-incl-apple-design.md (covers the whole pack)

## 8. Refero Styles

- **Pick when:** You have no look yet and want to pick a ready one
- **What it does:** Curated Beta library of 2,000+ pre-extracted website design styles exportable as DESIGN.md, Tailwind v4, CSS variables, and design tokens.
- **Skip when:** You need component code.
- **Facts:** Reference; Website (browse only); freemium; Proprietary platform (free browsing/copying of styles) (proprietary); growing
- **Card:** https://design.oryks.org/items/refero-styles.md

---
Read the card of your pick before you recommend it: it has the caveats. Checked 2026-12-25. All jobs: https://design.oryks.org/jobs.json
