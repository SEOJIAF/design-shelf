---
name: design-shelf
description: Use when choosing a UI library, component kit, motion or animation library, icon set, shader, WebGL or 3D library, chart library, design reference site or agent design skill for a frontend task. Looks the job up in The Design Shelf, a checked catalog of 87 entries with pricing, license and caveats, and picks the best fit.
---

# The Design Shelf

A curated catalog of 87 frontend tools at https://design.oryks.org, checked on 2026-12-22. Every entry has its pricing, license and the catch.

## Rules

1. Before recommending or installing a UI library, component, motion, icon, 3D, chart or design-skill tool, fetch https://design.oryks.org/catalog.json (fallback: https://design.oryks.org/llms.txt). If neither is reachable, use the index below.
2. Match `type` to the job; do not offer a reference site when the job needs a library.
3. Respect pricing: prefer `tier` free, then freemium. Suggest paid tools only when the person accepts paying, and quote the price.
4. Respect licensing: `licenseGroup` permissive is safe for commercial work. Name the license and its catch for open-core, conditions, proprietary or unclear entries before using their code or assets.
5. Read `caveats` and follow them in the code you write (package name, peer deps, client-only rules, reduced motion, cleanup).
6. Break ties with `preferredStack` (React, Tailwind, shadcn/ui), then the project's existing stack, then `stars`.
7. Give one pick and one runner-up, each with its url, pricing, license and the caveat that matters, and say the catalog was checked on 2026-12-22.
8. Prefer a tool already in the project over adding a new one that does the same job.

## Index

| Name | Type | Tier | License | URL |
| --- | --- | --- | --- | --- |
| Taste Skill (Leonxlnx/taste-skill) | Agent skill | free | MIT | https://github.com/Leonxlnx/taste-skill |
| shadcn/ui | UI library | free | MIT | https://ui.shadcn.com/ |
| Impeccable | Agent skill | free | Apache-2.0 | https://impeccable.style/ |
| Three.js | WebGL library | free | MIT | https://threejs.org/ |
| Emil Kowalski Skills (incl. apple-design) | Agent skill | free | MIT | https://aiforui.dev/skills/apple-design |
| Playwright MCP | MCP server | free | Apache-2.0 | https://github.com/microsoft/playwright-mcp |
| GSAP | Motion library | free | Proprietary — Webflow Standard 'No Charge' License | https://gsap.com/ |
| Unslop | Agent skill | free | CC-BY-4.0 | https://heydamir.design/unslop |
| Anatomy | Agent skill | free | MIT | https://skills.wheresryan.sh/anatomy |
| MapToPoster | Tool | free | MIT | https://github.com/originalankur/maptoposter |
| PixelFX | VFX library | free | MIT | https://patch-gg.github.io/pixelfx/ |
| apple-design-skill (dickwu) | Agent skill | free | MIT | https://github.com/dickwu/apple-design-skill |
| Liquid Glass UI | UI library | free | MIT | https://liquidglass.onemorethink.dev/ |
| Transitions.dev | UI library | freemium | Custom / NOASSERTION (tooling MIT; transitions & skills non-redistribution) | https://transitions.dev/ |
| css-doodle | Creative coding | free | MPL-2.0 (weak file-level copyleft — NOT MIT) | https://css-doodle.com/ |
| Canvas UI | UI library | free | MIT + Commons Clause v1.0 (source-available, NOT OSI open source) | https://canvasui.dev/ |
| Libraries.dev | UI library | freemium | MIT (9 UI effect libs); Commercial restriction on 3 ML models | https://libraries.dev/ |
| Hairline | Motion library | free | MIT | https://hairline.lucasmarkes.com/ |
| Paper Shaders | Shader library | free | Apache-2.0 | https://shaders.paper.design/ |
| Tegaki | Motion library | free | MIT | https://tegaki.ink/ |
| Pixelcore | Agent skill | free | MIT | https://github.com/xikhar/pixelcore |
| Stack Diagram | Tool | free | MIT (code/docs); SIL OFL 1.1 (fonts) | https://stacks.caru.moe/ |
| Evil Charts | UI library | free | MIT | https://evilcharts.com/ |
| Figma MCP Server Guide | MCP server | free | None specified (official Figma docs/guide repo) | https://github.com/figma/mcp-server-guide |
| Dimensional Drawing | Agent skill | free | MIT | https://github.com/enesozturk/dimensional-drawing |
| GLSL Studies | Shader library | free | MIT | https://github.com/gokayfem/glsl-studies |
| beUI | UI library | freemium | MIT (free OSS core); Commercial (Pro) | https://beui.dev/ |
| AffectUI | UI library | freemium | MIT (free tier); Commercial license (Pro) | https://www.affectui.com/ |
| BoardUI | UI library | freemium | MIT (free core); Commercial license (Pro) | https://www.boardui.com/ |
| UIArc | UI library | freemium | MIT (free OSS core); Commercial (Pro) | https://uiarc.dev/ |
| ascii.rest | Creative coding | free | MIT | https://ascii.rest/ |
| Spectral.js | Color library | free | MIT | https://spectraljs.com/ |
| Cloud Lab | Creative coding | free | MIT | https://cloud-lab-lovis.vercel.app/ |
| Looseleaf | UI library | free | MIT | https://kevintngo.github.io/looseleaf/ |
| Charles Skills (charles-ux-animation) | Agent skill | free | MIT | https://github.com/LemonFace0309/charles-skills/tree/main/skills/design/charles-ux-animation |
| apple-design-skill (naplesblue) | Agent skill | free | NOASSERTION | https://github.com/naplesblue/apple-design-skill |
| Bencho | UI library | freemium | MIT (claimed in README; GitHub reports NOASSERTION) | https://bencho.dev/ |
| orb-ui (exprmntl — unrelated voice orb library) | UI library | free | MIT | https://orb-ui.com/ |
| OriginKit | UI library | freemium | Proprietary platform (community/partner MCP plugin vellum-ai/originkit is MIT) | https://www.originkit.dev/ |
| beUI Native | UI library | freemium | MIT | https://beui.dev/ |
| 60fps | Reference | freemium | Proprietary | https://60fps.design/ |
| Amoeba | Tool | free | Proprietary | https://useamoeba.com/ |
| Animations.dev | Reference | paid | Proprietary course/docs | https://animations.dev/ |
| Apple Human Interface Guidelines & WWDC 2018 #803 | Reference | free | Apple Developer Documentation | https://developer.apple.com/design/human-interface-guidelines/ |
| Awesmos | UI library | freemium | Proprietary (commercial license on paid tiers) | https://awesmos.com/ |
| Awwwards | Reference | free | Proprietary gallery (free to browse) | https://www.awwwards.com/ |
| Cosmos | Reference | freemium | Proprietary | https://www.cosmos.so/ |
| eloyb.design (Eloy Benoffi portfolio) | Reference | free | Personal portfolio | https://eloyb.design/ |
| HorizonX | Asset library | paid | Proprietary | https://horizonx.so/ |
| Hover.dev | UI library | freemium | Proprietary (copyrighted; redistribution prohibited without permission) | https://www.hover.dev/ |
| Interface Craft | Reference | free | Proprietary / reference site | https://www.interfacecraft.dev/ |
| Kobra | UI library | freemium | Proprietary (Free tier is Personal Use Only) | https://kobra.systems/ |
| Laws of UX | Reference | free | Reference site | https://lawsofux.com/ |
| Mobbin | Reference | freemium | Proprietary | https://mobbin.com/ |
| MotionSites | Reference | freemium | Proprietary | https://motionsites.ai/ |
| OrbUI | UI library | freemium | Proprietary (commercial license; client work permitted on free & paid) | https://orbui.dev/ |
| Refero Styles | Reference | freemium | Proprietary platform (free browsing/copying of styles) | https://styles.refero.design/ |
| UserInterface.wiki | Reference | free | Reference site | https://www.userinterface.wiki/ |
| Motion-Primitives | Motion library | unlisted | unspecified | https://motion-primitives.com/docs |
| Cult UI | UI library | unlisted | unspecified | https://www.cult-ui.com/ |
| Animate UI | Motion library | unlisted | unspecified | https://animate-ui.com/ |
| React Bits | UI library | unlisted | unspecified | https://reactbits.dev/ |
| Dark | Reference | free | Proprietary (Y5K LLC) | https://www.dark.design/ |
| Godly | Reference | free | Proprietary | https://godly.design/ |
| Minimal Gallery | Reference | free | Proprietary | https://minimal.gallery/ |
| Websites on Display | Reference | free | Proprietary | https://ondisplay.website/ |
| dqnamo Lab (formerly Kitchen) | UI library | free | No LICENSE file; package.json says ISC with "private": true | https://www.dqnamo.com/lab |
| Motion | Motion library | freemium | MIT | https://motion.dev/ |
| Phosphor Icons | Icon library | free | MIT | https://phosphoricons.com/ |
| cnfast | Utility | free | MIT | https://github.com/aidenybai/cnfast |
| Watermelon UI | UI library | free | MIT | https://ui.watermelon.sh |
| KokonutUI | UI library | freemium | MIT (free components); commercial license for Pro | https://kokonutui.com/ |
| Apache ECharts | Data viz library | free | Apache-2.0 (echarts-gl: BSD-3-Clause) | https://echarts.apache.org/ |
| Anime.js | Motion library | freemium | MIT (core); commercial license for the Editor Kit | https://animejs.com/ |
| Charles Skills (charles-design-laws) | Agent skill | free | MIT | https://github.com/LemonFace0309/charles-skills/tree/main/skills/drops/charles-design-laws |
| Base UI | UI library | free | MIT | https://base-ui.com |
| Sonner | UI library | free | MIT | https://sonner.emilkowal.ski |
| NumberFlow | Motion library | free | MIT | https://number-flow.barvian.me |
| Lenis | Motion library | free | MIT | https://lenis.dev |
| AutoAnimate | Motion library | free | MIT | https://auto-animate.formkit.com |
| Floating UI | Utility | free | MIT | https://floating-ui.com |
| React Three Fiber | WebGL library | free | MIT | https://r3f.docs.pmnd.rs |
| Cobe | Shader library | free | MIT | https://cobe.vercel.app |
| XYFlow (React Flow) | UI library | freemium | MIT (core) | https://xyflow.com |
| Observable Plot | Data viz library | free | ISC | https://observablehq.github.io/plot/ |
| Lucide | Icon library | free | ISC (Feather-derived icons MIT) | https://lucide.dev |
| Open Props | Utility | free | MIT | https://open-props.style |
