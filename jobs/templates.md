# Start from a template, section or prompt

"Text" is the skill itself, to read without installing. Best fit first: take the closest line that suits your stack, price and license. More on any of them: https://design.oryks.org/items/<name>.md, with the name in `code`.

1. **uberdesigner** (`uberdesigner`): You want tested prompts and Vite + React starters. freemium, license: proprietary, growing.
2. **GetLayers AI** (`getlayers-ai`): You want premium sections and 3D scenes as prompts. freemium, license: proprietary, established.
3. **MotionSites** (`motionsites`): You want prompts for animated or 3D sites. freemium, license: proprietary, growing.
4. **Awesmos** (`awesmos`): You want animated landing sections in React and Tailwind. freemium, license: proprietary, growing.
5. **HorizonX** (`horizonx`): You will pay for glass, shader and template packs with Figma files. paid, license: proprietary, growing.
6. **uberdesigner MCP & Skills** (`uberdesigner-skills`): You want uberdesigner templates pulled in from the terminal. free, permissive, early.
7. **GetLayers MCP & Plugin** (`getlayers-plugin`): You own GetLayers Full Stack and want its assets through MCP. freemium, license: unclear, early.
8. **GetLayers Figma Plugin** (`getlayers-figma-plugin`): You design in Figma. freemium, license: proprietary, growing.
9. **MotionSites Cinematic Web Builder** (`motionsites-web-builder`): You want Claude to adapt one of 39 free cinematic designs to your business. free, permissive, growing, 2,300 tokens. [Text](https://raw.githubusercontent.com/Motionsites-AI/claude-skill/main/plugins/motionsites-web-builder/skills/motionsites-web-builder/SKILL.md)

Wrong job? If you want something original: [Design a new website or landing page](https://design.oryks.org/jobs/new-page.md).

## Details

For requests like: "ready-made landing sections", "premium template", "website prompts for AI".

### 1. uberdesigner

- **Pick when:** You want tested prompts and Vite + React starters
- **What it does:** Commercial library of 2,729 website/UI templates and browser micro-tools (text animation, ASCII, background remover, upscale, glass/relight) packaged as AI prompts and Vite + React projects.
- **Skip when:** You need OSI open-source assets, free commercial templates, Figma files for every item, or unwatermarked prompts.
- **Facts:** UI library; Vite + React, HTML/CSS, AI prompts, 26 Figma files; freemium; Proprietary (commercial use on active Pro only; no AI training) (proprietary); growing
- **Page:** https://design.oryks.org/items/uberdesigner.md

### 2. GetLayers AI

- **Pick when:** You want premium sections and 3D scenes as prompts
- **What it does:** Commercial library of web templates, 3D WebGL scenes, motion sections, video backgrounds, and gradients as AI prompts (plus Next.js source on Full Stack).
- **Skip when:** You need open-source code you can redistribute, or a free component library.
- **Facts:** UI library; HTML prompts, Next.js 16 (Full Stack); freemium; Proprietary (commercial license; no resale/scraping) (proprietary); established
- **Page:** https://design.oryks.org/items/getlayers-ai.md

### 3. MotionSites

- **Pick when:** You want prompts for animated or 3D sites
- **What it does:** Catalog of 3D/animated website prompts and templates for AI coding agents.
- **Skip when:** You need a maintained library.
- **Facts:** Reference; Website (browse only); freemium; Proprietary (proprietary); growing
- **Page:** https://design.oryks.org/items/motionsites.md

### 4. Awesmos

- **Pick when:** You want animated landing sections in React and Tailwind
- **What it does:** Animated React landing-page components, hero sections, blocks, gradients, and multi-page templates with source code and AI prompts; same studio as OrbUI (Aashish Kumar).
- **Skip when:** You need app UI such as forms and tables.
- **Facts:** UI library; React, Tailwind CSS; freemium; Proprietary (commercial license on paid tiers) (proprietary); growing
- **Page:** https://design.oryks.org/items/awesmos.md

### 5. HorizonX

- **Pick when:** You will pay for glass, shader and template packs with Figma files
- **What it does:** Subscription library of UI templates, glass carousels, and shader backgrounds with Figma/MCP connector.
- **Skip when:** You need free or open-source assets.
- **Facts:** Asset library; Figma, React templates; paid; Proprietary (proprietary); growing
- **Page:** https://design.oryks.org/items/horizonx.md

### 6. uberdesigner MCP & Skills

- **Pick when:** You want uberdesigner templates pulled in from the terminal
- **What it does:** Open-source plugin bundling the hosted uberdesigner MCP server (ui_morph, template lookup) plus deploy-stack and agent-swarm-build skills.
- **Skip when:** You want battle-tested community skills without a proprietary OAuth MCP backend.
- **Facts:** MCP server; HTTP MCP / Agent skill (Claude Code, Cursor, Codex, Gemini CLI); free; Apache-2.0 (repo/skills; pulled templates proprietary); early
- **Its agent skill:** https://raw.githubusercontent.com/seanaiux/uberdesigner-skills/main/skills/agent-swarm-build/SKILL.md (4 reference files on its page)
- **Install:** `claude mcp add --transport http uberdesigner https://uberdesigner.ai/api/mcp`
- **Page:** https://design.oryks.org/items/uberdesigner-skills.md

### 7. GetLayers MCP & Plugin

- **Pick when:** You own GetLayers Full Stack and want its assets through MCP
- **What it does:** Official Claude Code plugin and remote HTTP MCP server connecting agents to GetLayers assets, tools, Figma matches, and Studio generators.
- **Skip when:** You do not have a paid GetLayers plan.
- **Facts:** MCP server; Remote HTTP MCP (Claude Code, Cursor, Codex); freemium; None (unclear); early
- **Its agent skill:** https://raw.githubusercontent.com/textura-agency/getlayers-plugin/main/plugins/getlayers/skills/getlayers/SKILL.md (1 reference files on its page)
- **Install:** `/plugin marketplace add textura-agency/getlayers-plugin`
- **Page:** https://design.oryks.org/items/getlayers-plugin.md

### 8. GetLayers Figma Plugin

- **Pick when:** You design in Figma
- **What it does:** Figma plugin importing GetLayers templates, live-tuned gradients, 3D scenes, and backgrounds into Figma.
- **Skip when:** You do not work in Figma or do not plan to pay for premium imports.
- **Facts:** Tool; Figma; freemium; Proprietary (commercial license; no resale) (proprietary); growing
- **Page:** https://design.oryks.org/items/getlayers-figma-plugin.md

### 9. MotionSites Cinematic Web Builder

- **Pick when:** You want Claude to adapt one of 39 free cinematic designs to your business
- **What it does:** Four Claude Code skills that build a site from a finished MotionSites design: pages that play a film as you scroll, walk-in tours of a real place, live 3D pages, and landing pages. Comes with 39 designs and their full prompts, plus links to 76 free background videos.
- **Skip when:** You want a fully original look, or a plain, light page with little motion.
- **Facts:** Agent skill; free; MIT, except the Web Builder skill's example prompts and media (© MotionSites: fine in your own and client sites, no resale or redistribution); growing; about 2,300 tokens to load
- **Needs:** Your own image and video tool or clips for film-style pages; Playwright helps with the screenshot check
- **Read without installing:** https://raw.githubusercontent.com/Motionsites-AI/claude-skill/main/plugins/motionsites-web-builder/skills/motionsites-web-builder/SKILL.md (14 reference files on its page)
- **Install:** `/plugin marketplace add Motionsites-AI/claude-skill`, then `/plugin install motionsites-web-builder@motionsites`
- **Page:** https://design.oryks.org/items/motionsites-web-builder.md

---
Read the page of your pick before you recommend it: it has the caveats. Checked 2027-01-02. All jobs: https://design.oryks.org/jobs.json
