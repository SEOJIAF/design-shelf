# Design a new website or landing page

Same page as https://design.oryks.org/jobs/new-page.md

"Text" is the skill itself, to read without installing. Best fit first: take the closest line that suits your stack, price and license. More on any of them: https://design.oryks.org/items/<name>.md, with the name in `code`.

1. **Taste Skill (Leonxlnx/taste-skill)** (`taste-skill-leonxlnx-taste-skill`): Default: one brief to one finished, browser-checked site. free, permissive, established, 1,500 tokens. [Text](https://raw.githubusercontent.com/Leonxlnx/taste-skill/main/skills/taste-skill/SKILL.md)
2. **Hallmark** (`hallmark`): You want to choose from three strong themes first. free, permissive, growing, 4,600 tokens. [Text](https://raw.githubusercontent.com/Nutlope/hallmark/main/skills/hallmark/SKILL.md)
3. **charles-unreasonable-craft** (`charles-unreasonable-craft`): It has to look award-level and there is time for it. free, permissive, early, 3,100 tokens. Style risk: Pushes bold pages full of motion, which can be hard to scan. Feedback from a user: “my eyes just get lost”. [Text](https://raw.githubusercontent.com/LemonFace0309/charles-skills/main/skills/design/charles-unreasonable-craft/SKILL.md)
4. **/impeccable shape** (`impeccable-shape`): You also want commands to keep improving it, or it is a native app. free, permissive, established. [Text](https://raw.githubusercontent.com/pbakaus/impeccable/main/plugin/skills/impeccable/reference/shape.md)
5. **antialgorithm** (`antialgorithm`): The direction is open and the first ideas feel generic. free, permissive, early, 2,500 tokens. [Text](https://raw.githubusercontent.com/mankidev/antialgorithm/main/SKILL.md)
6. **frontend-design** (`frontend-design`): You want light guidance only, for few tokens. free, permissive, established, 2,300 tokens. [Text](https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md)
7. **apple-design-skill (naplesblue)** (`apple-design-skill-naplesblue`): It should look like apple.com. free, permissive, early, 3,900 tokens. [Text](https://raw.githubusercontent.com/naplesblue/apple-design-skill/main/SKILL.md)
8. **next16-claude-starter** (`next16-claude-starter`): There is no project yet and Next.js 16 is fine. free, permissive, growing. [Text](https://raw.githubusercontent.com/textura-agency/next16-claude-starter/main/CLAUDE.md)
9. **charles-hero-mockups** (`charles-hero-mockups`): You want to see the hero as an image before building. free, permissive, early, 2,800 tokens. [Text](https://raw.githubusercontent.com/LemonFace0309/charles-skills/main/skills/drops/charles-hero-mockups/SKILL.md)
10. **MotionSites Cinematic Web Builder** (`motionsites-web-builder`): You want a cinematic scroll, walk-in or 3D site based on a finished design. free, permissive, growing, 2,300 tokens. [Text](https://raw.githubusercontent.com/Motionsites-AI/claude-skill/main/plugins/motionsites-web-builder/skills/motionsites-web-builder/SKILL.md)

Wrong job? If it is a dashboard or app screen: [Design a dashboard or app screen](https://design.oryks.org/jobs/product-ui.md). If a ready template or prompt is enough: [Start from a template, section or prompt](https://design.oryks.org/jobs/templates.md).

## Details

For requests like: "design a landing page", "build a portfolio", "make it distinctive, not a template", "make a cinematic scroll website".

### 1. Taste Skill (Leonxlnx/taste-skill)

- **Pick when:** Default: one brief to one finished, browser-checked site
- **What it does:** Designs and builds a whole website from a brief: picks a layout direction, writes plain copy, builds the sections, then checks the page in a real browser at phone and desktop size.
- **Skip when:** The design is fine and only needs small fixes, or the content and section order must stay as they are.
- **Facts:** Agent skill; free; MIT; established; about 1,500 tokens to load
- **Needs:** Node 22+; Chrome or Edge for the visual check
- **Read without installing:** https://raw.githubusercontent.com/Leonxlnx/taste-skill/main/skills/taste-skill/SKILL.md (42 reference files on its page)
- **Install:** `npx skills add Leonxlnx/taste-skill --skill design-taste-frontend`
- **Page:** https://design.oryks.org/items/taste-skill-leonxlnx-taste-skill.md

### 2. Hallmark

- **Pick when:** You want to choose from three strong themes first
- **What it does:** Designs a page around a material, such as paper or metal. Offers three of its 50 themes, builds the hero first, then checks the result for signs of AI design. Can also redesign or audit an existing page.
- **Skip when:** The project already has a design system to follow, or it is a dashboard or native app.
- **Facts:** Agent skill; free; MIT; growing; about 4,600 tokens to load
- **Needs:** Node 18+; Chrome and puppeteer-core for the browser checks
- **Read without installing:** https://raw.githubusercontent.com/Nutlope/hallmark/main/skills/hallmark/SKILL.md (99 reference files on its page)
- **Install:** `npx skills add nutlope/hallmark`
- **Page:** https://design.oryks.org/items/hallmark.md

### 3. charles-unreasonable-craft (from Charles Skills)

- **Pick when:** It has to look award-level and there is time for it
- **What it does:** Designs a site or app screen to the bar of an Awwwards Site of the Day. Not for small tweaks.
- **Style risk:** Pushes bold pages full of motion, which can be hard to scan. Feedback from a user: “my eyes just get lost”. Ask for one focal point per screen, or pick a calmer skill.
- **Facts:** Agent skill; free; MIT; early; about 3,100 tokens to load
- **Needs:** Node 18+, Chrome and ffmpeg
- **Read without installing:** https://raw.githubusercontent.com/LemonFace0309/charles-skills/main/skills/design/charles-unreasonable-craft/SKILL.md (4 reference files on its page)
- **Install:** `npx skills add LemonFace0309/charles-skills --skill charles-unreasonable-craft`
- **Page:** https://design.oryks.org/items/charles-unreasonable-craft.md

### 4. /impeccable shape

- **Pick when:** You also want commands to keep improving it, or it is a native app
- **What it does:** Plans the UX and UI of a new screen before code.
- **Facts:** Agent skill; free; Apache-2.0; established
- **Read without installing:** https://raw.githubusercontent.com/pbakaus/impeccable/main/plugin/skills/impeccable/SKILL.md then https://raw.githubusercontent.com/pbakaus/impeccable/main/plugin/skills/impeccable/reference/shape.md (1 reference files on its page)
- **Install:** `npx impeccable install`, then `/impeccable shape`
- **Page:** https://design.oryks.org/items/impeccable-shape.md

### 5. antialgorithm

- **Pick when:** The direction is open and the first ideas feel generic
- **What it does:** Makes the agent name its most average idea first, then move away from it for a reason taken from the project. Works for names, copy, stories, posters and UI.
- **Skip when:** The look or wording is already decided, or you want the plain, standard version.
- **Facts:** Agent skill; free; MIT; early; about 2,500 tokens to load
- **Needs:** Python 3 for its scripts; numpy, Pillow and rsvg-convert or cairosvg for the SVG check
- **Read without installing:** https://raw.githubusercontent.com/mankidev/antialgorithm/main/SKILL.md (1 reference files on its page)
- **Install:** `npx skills add mankidev/antialgorithm`
- **Page:** https://design.oryks.org/items/antialgorithm.md

### 6. frontend-design (from Anthropic Skills)

- **Pick when:** You want light guidance only, for few tokens
- **What it does:** Short guidance for distinctive UI: direction, type and choices that do not read as templates. No scripts.
- **Facts:** Agent skill; free; Apache-2.0 (per README); established; about 2,300 tokens to load
- **Read without installing:** https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md
- **Install:** `npx skills add anthropics/skills --skill frontend-design`
- **Page:** https://design.oryks.org/items/frontend-design.md

### 7. apple-design-skill (naplesblue)

- **Pick when:** It should look like apple.com
- **What it does:** Builds web pages in the current apple.com and macOS look: open white canvas, full-width bands, one clear focal point, thin lines instead of cards, and frosted glass only where layers overlap. Ships tokens, components and a self-check.
- **Skip when:** You need a check against Apple's guidelines, a native app, or a layout built from cards.
- **Facts:** Agent skill; free; MIT (LICENSE file; GitHub reports NOASSERTION); early; about 3,900 tokens to load
- **Read without installing:** https://raw.githubusercontent.com/naplesblue/apple-design-skill/main/SKILL.md (9 reference files on its page)
- **Install:** `git clone https://github.com/naplesblue/apple-design-skill.git ~/.claude/skills/apple-liquid-glass`
- **Page:** https://design.oryks.org/items/apple-design-skill-naplesblue.md

### 8. next16-claude-starter

- **Pick when:** There is no project yet and Next.js 16 is fine
- **What it does:** A Next.js 16 and React 19 starter for animated marketing sites, with spring motion, text animation, Lenis, Tailwind v4, a vault of conventions, and hooks that make the agent read and update it.
- **Skip when:** You have an existing app, another framework or a small token budget.
- **Facts:** Agent skill; free; Unlicense; growing
- **Needs:** Node 22.13+ and Yarn
- **Read without installing:** https://raw.githubusercontent.com/textura-agency/next16-claude-starter/main/CLAUDE.md
- **Install:** `git clone https://github.com/textura-agency/next16-claude-starter.git my-project`
- **Page:** https://design.oryks.org/items/next16-claude-starter.md

### 9. charles-hero-mockups (from Charles Skills)

- **Pick when:** You want to see the hero as an image before building
- **What it does:** Mocks up landing-page heroes as finished images before any code is written.
- **Facts:** Agent skill; free; MIT; early; about 2,800 tokens to load
- **Needs:** Python 3 and an OpenAI API key (paid image generation)
- **Read without installing:** https://raw.githubusercontent.com/LemonFace0309/charles-skills/main/skills/drops/charles-hero-mockups/SKILL.md (1 reference files on its page)
- **Install:** `npx skills add LemonFace0309/charles-skills --skill charles-hero-mockups`
- **Page:** https://design.oryks.org/items/charles-hero-mockups.md

### 10. MotionSites Cinematic Web Builder

- **Pick when:** You want a cinematic scroll, walk-in or 3D site based on a finished design
- **What it does:** Four Claude Code skills that build a site from a finished MotionSites design: pages that play a film as you scroll, walk-in tours of a real place, live 3D pages, and landing pages. Comes with 39 designs and their full prompts, plus links to 76 free background videos.
- **Skip when:** You want a fully original look, or a plain, light page with little motion.
- **Facts:** Agent skill; free; MIT, except the Web Builder skill's example prompts and media (© MotionSites: fine in your own and client sites, no resale or redistribution); growing; about 2,300 tokens to load
- **Needs:** Your own image and video tool or clips for film-style pages; Playwright helps with the screenshot check
- **Read without installing:** https://raw.githubusercontent.com/Motionsites-AI/claude-skill/main/plugins/motionsites-web-builder/skills/motionsites-web-builder/SKILL.md (14 reference files on its page)
- **Install:** `/plugin marketplace add Motionsites-AI/claude-skill`, then `/plugin install motionsites-web-builder@motionsites`
- **Page:** https://design.oryks.org/items/motionsites-web-builder.md

---
Read the page of your pick before you recommend it: it has the caveats. Checked 2027-01-02. All jobs: https://design.oryks.org/jobs.json
