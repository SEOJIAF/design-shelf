---
name: design-shelf
description: Use when choosing a UI library, component kit, motion or animation library, icon set, shader, WebGL or 3D library, chart library, design tokens, design reference site or agent design skill for a frontend task, or a whole stack for a landing page, dashboard, 3D hero, design system, AI app UI or agent design review. Looks the job up in The Design Shelf, a checked catalog of 125 entries with pricing, license, caveats and when to use each, and picks the best fit.
---

# The Design Shelf

A curated catalog of 125 frontend tools at https://design.oryks.org, checked on 2026-12-24. Every entry has its pricing, license, maturity, install command, when to use it, when not to, and the catch.

## Rules

1. Before recommending or installing a UI library, component, motion, icon, 3D, chart, token or design-skill tool, fetch https://design.oryks.org/catalog.json (fallback: https://design.oryks.org/llms.txt). If neither is reachable, use the index below.
2. For a whole build, check https://design.oryks.org/recommend.json first: `landing-page`, `dashboard`, `3d-hero`, `design-system`, `ai-app-ui`, `agent-design-review`.
3. Match `type` and `framework` to the job and the project's stack; do not offer a reference site when the job needs a library.
4. Keep entries whose `use_when` fits and drop those whose `avoid_when` matches; look at `alternatives` before settling.
5. Respect pricing: prefer `tier` free, then freemium. Suggest paid tools only when the person accepts paying, and quote the price.
6. Respect licensing: `licenseGroup` permissive is safe for commercial work. Name the license and its catch for open-core, conditions, proprietary or unclear entries before using their code or assets.
7. Prefer `maturity` established for production work; flag early picks and pin their versions; treat experimental entries as study-only.
8. Read `caveats` and follow them in the code you write; run `install` as given.
9. Break ties with `preferredStack` (React, Tailwind, shadcn/ui), then the project's existing stack, then `stars`.
10. Give one pick and one runner-up, each with its url, pricing, license and the caveat that matters, link its card (https://design.oryks.org/items/<slug>.md), and say the catalog was checked on 2026-12-24.
11. Prefer a tool already in the project over adding a new one that does the same job.

## Stacks

- **landing-page**: shadcn-ui, motion, lenis, paper-shaders, lucide, godly, taste-skill-leonxlnx-taste-skill
- **dashboard**: shadcn-ui, apache-echarts, evil-charts, numberflow, sonner, lucide
- **3d-hero**: react-three-fiber, three-js, cobe, gsap, lenis, awwwards
- **design-system**: base-ui, floating-ui, open-props, shadcn-ui, lucide, laws-of-ux
- **ai-app-ui**: kokonutui, affectui, orbui, shadcn-ui, motion, sonner
- **agent-design-review**: impeccable, unslop, charles-skills-charles-design-laws, apple-design-skill-dickwu, playwright-mcp, taste-skill-leonxlnx-taste-skill

## Index

| Slug | Type | Framework | Tier | License | Maturity |
| --- | --- | --- | --- | --- | --- |
| taste-skill-leonxlnx-taste-skill | Agent skill | Agent skill (Claude Code, Codex, Cursor) | free | MIT | established |
| shadcn-ui | UI library | React, Tailwind CSS | free | MIT | established |
| impeccable | Agent skill | Agent skill (Claude Code, Codex, Cursor) | free | Apache-2.0 | established |
| three-js | WebGL library | JavaScript (WebGL, WebGPU) | free | MIT | established |
| emil-kowalski-skills-incl-apple-design | Agent skill | Agent skill (Claude Code, Codex, Cursor) | free | MIT | established |
| playwright-mcp | MCP server | MCP server (Node.js) | free | Apache-2.0 | established |
| gsap | Motion library | JavaScript (any framework) | free | Proprietary — Webflow Standard 'No Charge' License | established |
| unslop | Agent skill | Agent skill (Claude Code, Codex, Cursor) | free | CC-BY-4.0 | growing |
| anatomy | Agent skill | Agent skill (Claude Code, Codex, Cursor) | free | MIT | growing |
| maptoposter | Tool | Python CLI | free | MIT | growing |
| pixelfx | VFX library | JavaScript (canvas) | free | MIT | growing |
| apple-design-skill-dickwu | Agent skill | Agent skill (Claude Code, Codex, Cursor) | free | MIT | growing |
| liquid-glass-ui | UI library | React 19, Tailwind CSS 4, WebGL2 | free | MIT | growing |
| transitions-dev | UI library | React, CSS | freemium | Custom / NOASSERTION (tooling MIT; transitions & skills non-redistribution) | growing |
| css-doodle | Creative coding | Web component (CSS) | free | MPL-2.0 (weak file-level copyleft — NOT MIT) | established |
| canvas-ui | UI library | TypeScript (canvas) | free | MIT + Commons Clause v1.0 (source-available, NOT OSI open source) | growing |
| libraries-dev | UI library | React (shaders) | freemium | MIT (9 UI effect libs); Commercial restriction on 3 ML models | growing |
| hairline | Motion library | TypeScript | free | MIT | growing |
| paper-shaders | Shader library | React, vanilla JS (WebGL) | free | Apache-2.0 | growing |
| tegaki | Motion library | TypeScript | free | MIT | growing |
| pixelcore | Agent skill | Agent skill (Claude Code, Codex, Cursor) | free | MIT | growing |
| stack-diagram | Tool | Web tool | free | MIT (code/docs); SIL OFL 1.1 (fonts) | growing |
| evil-charts | UI library | React, Tailwind CSS, shadcn/ui | free | MIT | growing |
| figma-mcp-server-guide | MCP server | MCP server (Figma) | free | None specified (official Figma docs/guide repo) | growing |
| dimensional-drawing | Agent skill | Agent skill (Claude Code, Codex, Cursor) | free | MIT | early |
| glsl-studies | Shader library | GLSL | free | MIT | early |
| beui | UI library | React | freemium | MIT (free OSS core); Commercial (Pro) | early |
| affectui | UI library | React 19 | freemium | MIT (free tier); Commercial license (Pro) | early |
| boardui | UI library | React | freemium | MIT (free core); Commercial license (Pro) | early |
| uiarc | UI library | React | freemium | MIT (free OSS core); Commercial (Pro) | early |
| ascii-rest | Creative coding | TypeScript | free | MIT | early |
| spectral-js | Color library | JavaScript | free | MIT | early |
| cloud-lab | Creative coding | JavaScript (WebGL) | free | MIT | early |
| looseleaf | UI library | TypeScript | free | MIT | early |
| charles-skills-charles-ux-animation | Agent skill | Agent skill (Claude Code, Codex, Cursor) | free | MIT | early |
| apple-design-skill-naplesblue | Agent skill | Agent skill (Claude Code, Codex, Cursor) | free | NOASSERTION | early |
| bencho | UI library | React | freemium | MIT (claimed in README; GitHub reports NOASSERTION) | early |
| orb-ui-exprmntl-unrelated-voice-orb-library | UI library | React | free | MIT | early |
| originkit | UI library | React, Next.js, Vite, Framer | freemium | Proprietary platform (community/partner MCP plugin vellum-ai/originkit is MIT) | early |
| beui-native | UI library | React Native | freemium | MIT | early |
| 60fps | Reference | Website (browse only) | freemium | Proprietary | established |
| amoeba | Tool | macOS app | free | Proprietary | early |
| animations-dev | Reference | Course (web) | paid | Proprietary course/docs | established |
| apple-human-interface-guidelines-wwdc-2018-803 | Reference | Reference (Apple docs and video) | free | Apple Developer Documentation | established |
| awesmos | UI library | React, Tailwind CSS | freemium | Proprietary (commercial license on paid tiers) | growing |
| awwwards | Reference | Website (browse only) | free | Proprietary gallery (free to browse) | established |
| cosmos | Reference | Website (browse only) | freemium | Proprietary | growing |
| eloyb-design-eloy-benoffi-portfolio | Reference | Website (browse only) | free | Personal portfolio | established |
| horizonx | Asset library | Figma, React templates | paid | Proprietary | growing |
| hover-dev | UI library | React, Tailwind CSS | freemium | Proprietary (copyrighted; redistribution prohibited without permission) | established |
| interface-craft | Reference | Website (browse only) | free | Proprietary / reference site | growing |
| kobra | UI library | React | freemium | Proprietary (Free tier is Personal Use Only) | early |
| laws-of-ux | Reference | Website (browse only) | free | Reference site | established |
| mobbin | Reference | Website (browse only) | freemium | Proprietary | established |
| motionsites | Reference | Website (browse only) | freemium | Proprietary | growing |
| orbui | UI library | React | freemium | Proprietary (commercial license; client work permitted on free & paid) | early |
| refero-styles | Reference | Website (browse only) | freemium | Proprietary platform (free browsing/copying of styles) | growing |
| userinterface-wiki | Reference | Website (browse only) | free | Reference site | growing |
| motion-primitives | Motion library | React, Next.js, Tailwind CSS, shadcn/ui | unlisted | unspecified | growing |
| cult-ui | UI library | React, Next.js, Tailwind CSS, shadcn/ui | unlisted | unspecified | growing |
| animate-ui | Motion library | React, Next.js, Tailwind CSS, shadcn/ui | unlisted | unspecified | growing |
| react-bits | UI library | React | unlisted | unspecified | established |
| dark-design | Reference | Website (browse only) | free | Proprietary (Y5K LLC) | growing |
| godly | Reference | Website (browse only) | free | Proprietary | established |
| minimal-gallery | Reference | Website (browse only) | free | Proprietary | established |
| websites-on-display | Reference | Website (browse only) | free | Proprietary | growing |
| dqnamo-lab | UI library | React | free | No LICENSE file; package.json says ISC with "private": true | early |
| motion | Motion library | React, JavaScript | freemium | MIT | established |
| phosphor-icons | Icon library | React (also web, Vue) | free | MIT | established |
| cnfast | Utility | JavaScript | free | MIT | early |
| watermelon-ui | UI library | React 19, Tailwind CSS 4, Motion | free | MIT | early |
| kokonutui | UI library | React, Tailwind CSS, Motion, shadcn/ui | freemium | MIT (free components); commercial license for Pro | growing |
| apache-echarts | Data viz library | JavaScript (Canvas, SVG) | free | Apache-2.0 (echarts-gl: BSD-3-Clause) | established |
| anime-js | Motion library | JavaScript (any framework) | freemium | MIT (core); commercial license for the Editor Kit | established |
| charles-skills-charles-design-laws | Agent skill | Agent skill (Claude Code, Codex, Cursor) | free | MIT | early |
| base-ui | UI library | React | free | MIT | growing |
| sonner | UI library | React | free | MIT | established |
| numberflow | Motion library | React, Vue, Svelte, JavaScript | free | MIT | growing |
| lenis | Motion library | JavaScript, React, Vue | free | MIT | established |
| autoanimate | Motion library | JavaScript, React, Vue, Svelte | free | MIT | established |
| floating-ui | Utility | JavaScript, React, Vue | free | MIT | established |
| react-three-fiber | WebGL library | React | free | MIT | established |
| cobe | Shader library | JavaScript, React (WebGL) | free | MIT | growing |
| xyflow | UI library | React, Svelte | freemium | MIT (core) | established |
| observable-plot | Data viz library | JavaScript (SVG) | free | ISC | growing |
| lucide | Icon library | React, Vue, Svelte, JavaScript | free | ISC (Feather-derived icons MIT) | established |
| open-props | Utility | CSS | free | MIT | growing |
| jakubkrehel-skills | Agent skill | Agent skill (Claude Code, Codex, Cursor) | free | MIT | growing |
| interface-design | Agent skill | Agent skill (Claude Code, Codex, Cursor) | free | MIT | growing |
| ui-skills | Tool | CLI and MCP server (Node.js 22.19+) | free | MIT | growing |
| ibelick-skills | Agent skill | Agent skill (Claude Code, Codex, Cursor) | free | MIT | growing |
| open-ui | Reference | Agnostic (SwiftUI snippets) | free | None (no LICENSE file; all rights reserved by default) | experimental |
| atlas-stripe-motion | Agent skill | Agent skill (Three.js, Python 3, Puppeteer/FFmpeg) | free | Proprietary / Unclear (bundled Three.js r187 MIT; Inter SIL OFL 1.1) | early |
| bklit-ui | Data viz library | React (shadcn/ui, Tailwind v4, d3, Motion) + React Native/Expo | free | MIT | growing |
| charles-skills-charles-hero-effects | Agent skill | Agent skill (Claude Code, Codex, vanilla HTML/WebGL2) | free | MIT | growing |
| shader-gradient | Shader library | React (R3F/Three.js), Framer, Figma | free | MIT (claimed in README/npm; no root LICENSE file) | established |
| uberdesigner | UI library | Vite + React, HTML/CSS, AI prompts, 26 Figma files | freemium | Proprietary (commercial use on active Pro only; no AI training) | growing |
| uberdesigner-skills | MCP server | HTTP MCP / Agent skill (Claude Code, Cursor, Codex, Gemini CLI) | free | Apache-2.0 (repo/skills; pulled templates proprietary) | early |
| uberdesigner-studio | Agent skill | Agent skill (Claude Code, Node.js) | free | AGPL-3.0 | early |
| htwkr | Reference | Single-file HTML, Three.js, GSAP, GLSL | free | Proprietary | established |
| twomuch-studio | Reference | Next.js, React Three Fiber, Three.js | free | Proprietary | established |
| odama-studio | Reference | Next.js, GSAP, Lenis, WebGL | free | Proprietary | established |
| noomo-labs | Reference | Nuxt / Vue, Three.js, GSAP | free | Proprietary | established |
| shopify-editions-winter26 | Reference | Custom Shopify stack, Lenis, WebGL | free | Proprietary | established |
| studio-loop | Reference | Next.js, GSAP, Lenis | free | Proprietary | growing |
| guillaume-colombel | Reference | Nuxt / Vue, Three.js, GSAP, WebGL | free | Proprietary | growing |
| studio-k95 | Reference | Nuxt / Vue, Three.js, Lenis, WebGL | free | Proprietary | established |
| getlayers-ai | UI library | HTML prompts, Next.js 16 (Full Stack) | freemium | Proprietary (commercial license; no resale/scraping) | established |
| getlayers-plugin | MCP server | Remote HTTP MCP (Claude Code, Cursor, Codex) | freemium | None | early |
| getlayers-tools | Tool | Browser generators → AI prompts | free | Proprietary (commercial license; no resale/scraping) | growing |
| spring-text-engine | Motion library | React >=17, TypeScript, @react-spring/web | free | MIT (declared in package.json/npm; no root LICENSE file) | early |
| next16-claude-starter | Agent skill | Next.js 16, React 19, Tailwind v4, Claude Code | free | Unlicense | growing |
| ai-design-vault | Agent skill | Agent skill / Obsidian vault (Claude Code, Cursor, AGENTS.md) | free | Unlicense | early |
| getlayers-figma-plugin | Tool | Figma | freemium | Proprietary (commercial license; no resale) | growing |
| superpowers | Agent skill | Agent plugin (Claude Code, Codex, Grok and others) | free | MIT | established |
| mattpocock-skills | Agent skill | Agent skills (Claude Code, Cursor, Codex and others) | free | MIT | established |
| andrej-karpathy-skills | Agent skill | CLAUDE.md, Claude Code plugin | free | MIT (claimed in README; no license file) | established |
| anthropic-skills | Agent skill | Agent Skills (Claude Code, Claude.ai, API) | free | Apache-2.0 (per README) | established |
| ponytail | Agent skill | Agent plugin (Claude Code and others) | free | MIT | established |
| ui-ux-pro-max | Agent skill | Agent skill, CLI | freemium | MIT | established |
| graphify | Tool | Python, CLI and agent skill (Claude Code, Cursor, Codex, Gemini CLI) | freemium | Apache-2.0 | established |
| caveman | Agent skill | Agent skill, local proxy | freemium | Apache-2.0 | established |
| addyosmani-agent-skills | Agent skill | Agent skills (Claude Code and other agents) | free | MIT | established |
| skiper-ui | UI library | React, Next.js, shadcn/ui, Tailwind CSS | freemium | Proprietary (own license; not open source) | growing |
| magic-ui | UI library | React, TypeScript, Tailwind CSS, Motion | freemium | MIT | established |
