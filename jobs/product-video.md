# Make a product or launch video

For requests like: "launch video", "film my app", "animated promo".

Listed by fit, not popularity. Compare each "Pick when" with this case and take the closest one that passes your stack, price, license and needs. "Default" is the pick when nothing else is closer.

## 1. filming-software (from ibelick Skills)

- **Pick when:** Default: your real app, filmed as if through a lens
- **What it does:** Makes an MP4 product film of a site or app that looks filmed through a lens.
- **Facts:** Agent skill; free; MIT; growing; about 2,600 tokens to load
- **Needs:** a browser and ffmpeg
- **Install:** `npx skills add ibelick/skills --skill filming-software`
- **Card:** https://design.oryks.org/items/ibelick-skills.md (covers the whole pack)

## 2. charles-launch-videos (from Charles Skills)

- **Pick when:** A fast film cut to music, in Remotion
- **What it does:** Makes a beat-cut launch film from an app's rebuilt interface, in Remotion.
- **Facts:** Agent skill; free; MIT; early; about 3,500 tokens to load
- **Needs:** Node 18+, ffmpeg, uv and Chrome
- **Install:** `npx skills add LemonFace0309/charles-skills --skill charles-launch-videos`
- **Card:** https://design.oryks.org/items/charles-skills-charles-design-laws.md (covers the whole pack)

## 3. Atlas Stripe Motion

- **Pick when:** A ticket or checkout story you can remix
- **What it does:** An editable 12.5-second product film: a concert ticket sale with animated checkout, sell-out and music, built with Three.js. Change the event in a JSON brief, or edit the scene for another product.
- **Skip when:** You want to film your real interface, or need React components or real payments.
- **Facts:** Agent skill; free; Proprietary / Unclear (bundled Three.js r187 MIT; Inter SIL OFL 1.1) (proprietary); early; about 800 tokens to load
- **Needs:** Python 3 for HTML; Node 22.13+, Chrome and ffmpeg for MP4
- **Install:** `unzip atlas-stripe-motion.zip && python3 atlas-stripe-motion/scripts/build.py --out film.html`
- **Card:** https://design.oryks.org/items/atlas-stripe-motion.md

## 4. dimensional-drawing-motion (from Dimensional Drawing)

- **Pick when:** A spec sheet that draws itself
- **What it does:** Turns a finished sheet into a motion film of about 10 seconds.
- **Facts:** Agent skill; free; MIT; early; about 1,500 tokens to load
- **Needs:** a finished sheet; Node, Playwright and ffmpeg outside Claude
- **Install:** `npx skills add enesozturk/dimensional-drawing --skill dimensional-drawing-motion`
- **Card:** https://design.oryks.org/items/dimensional-drawing.md (covers the whole pack)

## 5. uberdesigner MCP & Skills

- **Pick when:** A replay of how the site was built
- **What it does:** Open-source plugin bundling the hosted uberdesigner MCP server (ui_morph, template lookup) plus deploy-stack and agent-swarm-build skills.
- **Skip when:** You want battle-tested community skills without a proprietary OAuth MCP backend.
- **Facts:** MCP server; HTTP MCP / Agent skill (Claude Code, Cursor, Codex, Gemini CLI); free; Apache-2.0 (repo/skills; pulled templates proprietary); early
- **Install:** `claude mcp add --transport http uberdesigner https://uberdesigner.ai/api/mcp`
- **Card:** https://design.oryks.org/items/uberdesigner-skills.md

---
Read the card of your pick before you recommend it: it has the caveats. Checked 2026-12-25. All jobs: https://design.oryks.org/jobs.json
