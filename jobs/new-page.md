# Design a new website or landing page

For requests like: "design a landing page", "build a portfolio", "make it distinctive, not a template", "make a cinematic scroll website".

Wrong job? If it is a dashboard or app screen: [Design a dashboard or app screen](https://design.oryks.org/jobs/product-ui.md). If a ready template or prompt is enough: [Start from a template, section or prompt](https://design.oryks.org/jobs/templates.md).

Listed by fit, not popularity. Compare each "Pick when" with this case and take the closest one that passes your stack, price, license and needs. "Default" is the pick when nothing else is closer.

## 1. Taste Skill (Leonxlnx/taste-skill)

- **Pick when:** Default: one brief to one finished, browser-checked site
- **What it does:** Designs and builds a whole website from a brief: picks a layout direction, writes plain copy, builds the sections, then checks the page in a real browser at phone and desktop size.
- **Skip when:** The design is fine and only needs small fixes, or the content and section order must stay as they are.
- **Facts:** Agent skill; free; MIT; established; about 1,500 tokens to load
- **Needs:** Node 22+; Chrome or Edge for the visual check
- **Install:** `npx skills add Leonxlnx/taste-skill --skill design-taste-frontend`
- **Card:** https://design.oryks.org/items/taste-skill-leonxlnx-taste-skill.md

## 2. charles-unreasonable-craft (from Charles Skills)

- **Pick when:** It has to look award-level and there is time for it
- **What it does:** Designs a site or app screen to the bar of an Awwwards Site of the Day. Not for small tweaks.
- **Facts:** Agent skill; free; MIT; early; about 3,100 tokens to load
- **Needs:** Node 18+, Chrome and ffmpeg
- **Install:** `npx skills add LemonFace0309/charles-skills --skill charles-unreasonable-craft`
- **Card:** https://design.oryks.org/items/charles-skills-charles-design-laws.md (covers the whole pack)

## 3. /impeccable shape

- **Pick when:** You also want commands to keep improving it, or it is a native app
- **What it does:** Plans the UX and UI of a new screen before code.
- **Facts:** Agent skill; free; Apache-2.0; established
- **Install:** `npx impeccable install`, then `/impeccable shape`
- **Card:** https://design.oryks.org/items/impeccable.md

## 4. antialgorithm

- **Pick when:** The direction is open and the first ideas feel generic
- **What it does:** Makes the agent name its most average idea first, then move away from it for a reason taken from the project. Works for names, copy, stories, posters and UI.
- **Skip when:** The look or wording is already decided, or you want the plain, standard version.
- **Facts:** Agent skill; free; MIT; early; about 2,500 tokens to load
- **Needs:** Python 3 for its scripts; numpy, Pillow and rsvg-convert or cairosvg for the SVG check
- **Install:** `npx skills add mankidev/antialgorithm`
- **Card:** https://design.oryks.org/items/antialgorithm.md

## 5. frontend-design (from Anthropic Skills)

- **Pick when:** You want light guidance only, for few tokens
- **What it does:** Short guidance for distinctive UI: direction, type and choices that do not read as templates. No scripts.
- **Facts:** Agent skill; free; Apache-2.0 (per README); established; about 2,300 tokens to load
- **Install:** `npx skills add anthropics/skills --skill frontend-design`
- **Card:** https://design.oryks.org/items/anthropic-skills.md (covers the whole pack)

## 6. apple-design-skill (naplesblue)

- **Pick when:** It should look like apple.com
- **What it does:** Builds web pages in the current apple.com and macOS look: open white canvas, full-width bands, one clear focal point, thin lines instead of cards, and frosted glass only where layers overlap. Ships tokens, components and a self-check.
- **Skip when:** You need a check against Apple's guidelines, a native app, or a layout built from cards.
- **Facts:** Agent skill; free; MIT (LICENSE file; GitHub reports NOASSERTION); early; about 3,900 tokens to load
- **Install:** `git clone https://github.com/naplesblue/apple-design-skill.git ~/.claude/skills/apple-liquid-glass`
- **Card:** https://design.oryks.org/items/apple-design-skill-naplesblue.md

## 7. next16-claude-starter

- **Pick when:** There is no project yet and Next.js 16 is fine
- **What it does:** A Next.js 16 and React 19 starter for animated marketing sites, with spring motion, text animation, Lenis, Tailwind v4, a vault of conventions, and hooks that make the agent read and update it.
- **Skip when:** You have an existing app, another framework or a small token budget.
- **Facts:** Agent skill; free; Unlicense; growing
- **Needs:** Node 22.13+ and Yarn
- **Install:** `git clone https://github.com/textura-agency/next16-claude-starter.git my-project`
- **Card:** https://design.oryks.org/items/next16-claude-starter.md

## 8. charles-hero-mockups (from Charles Skills)

- **Pick when:** You want to see the hero as an image before building
- **What it does:** Mocks up landing-page heroes as finished images before any code is written.
- **Facts:** Agent skill; free; MIT; early; about 2,800 tokens to load
- **Needs:** Python 3 and an OpenAI API key (paid image generation)
- **Install:** `npx skills add LemonFace0309/charles-skills --skill charles-hero-mockups`
- **Card:** https://design.oryks.org/items/charles-skills-charles-design-laws.md (covers the whole pack)

## 9. MotionSites Cinematic Web Builder

- **Pick when:** You want a cinematic scroll, walk-in or 3D site based on a finished design
- **What it does:** Four Claude Code skills that build a site from a finished MotionSites design: pages that play a film as you scroll, walk-in tours of a real place, live 3D pages, and landing pages. Comes with 39 designs and their full prompts, plus links to 76 free background videos.
- **Skip when:** You want a fully original look, or a plain, light page with little motion.
- **Facts:** Agent skill; free; MIT, except the Web Builder skill's example prompts and media (© MotionSites: fine in your own and client sites, no resale or redistribution); growing; about 2,300 tokens to load
- **Needs:** Your own image and video tool or clips for film-style pages; Playwright helps with the screenshot check
- **Install:** `/plugin marketplace add Motionsites-AI/claude-skill`, then `/plugin install motionsites-web-builder@motionsites`
- **Card:** https://design.oryks.org/items/motionsites-web-builder.md

---
Read the card of your pick before you recommend it: it has the caveats. Checked 2026-12-31. All jobs: https://design.oryks.org/jobs.json
