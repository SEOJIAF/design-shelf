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

## 6. Remotion Agent Skills

- **Pick when:** Any video built in React; larger companies pay for Remotion
- **What it does:** The official skills for making videos with Remotion, where a video is React code: new projects, animation, captions, maps and rendering.
- **Skip when:** You need a fully open-source tool, or a larger company does not want to pay.
- **Facts:** Agent skill; freemium; Proprietary — custom source-available Remotion License; no license file in the skills repo (proprietary); established; about 1,300 tokens to load
- **Needs:** Node.js; the skill sets up Remotion for a new project
- **Install:** `npx skills add remotion-dev/skills`
- **Card:** https://design.oryks.org/items/remotion-skills.md

## 7. Motion Canvas

- **Pick when:** An explainer with a voice-over, in TypeScript
- **What it does:** Write explainer videos in TypeScript and watch them in a live editor, where you can time them to a voice-over.
- **Skip when:** You want to build videos from React components, or need animation inside a web interface.
- **Facts:** Motion library; TypeScript (Vite); free; MIT; established
- **Install:** `npm init @motion-canvas@latest`
- **Card:** https://design.oryks.org/items/motion-canvas.md

## 8. Manim Community

- **Pick when:** A maths or algorithm explainer, in Python
- **What it does:** A Python framework for precise animations of maths, graphs and diagrams, rendered as video.
- **Skip when:** The animation has to run or react on a web page, or you do not want to write Python.
- **Facts:** Motion library; Python 3.11+; free; MIT; established
- **Install:** `pip install manim`
- **Card:** https://design.oryks.org/items/manim.md

## 9. gifenc

- **Pick when:** Export a canvas animation as a GIF
- **What it does:** A small, fast GIF encoder in plain JavaScript, for the browser and Node.js.
- **Skip when:** You are converting existing video, or want something that works without code.
- **Facts:** Utility; JavaScript (browser, Node.js); free; MIT; established
- **Install:** `npm i gifenc`
- **Card:** https://design.oryks.org/items/gifenc.md

## 10. Raylight

- **Pick when:** Your screenshots in a ready template, no code; free exports carry a badge
- **What it does:** A browser editor for product and launch videos: start from a template, drop in your own screenshots, or let your agent edit through its MCP server.
- **Skip when:** You need an open-source tool, or free videos without a badge.
- **Facts:** Tool; Web app, MCP server and API; freemium; Proprietary (Frames of Motion Inc.) (proprietary); growing
- **Install:** `claude mcp add --transport http raylight https://api.raylight.app/mcp`
- **Card:** https://design.oryks.org/items/raylight.md

## 11. Shotbase

- **Pick when:** A screen recording with automatic zooms; Mac only, paid after 7 days
- **What it does:** A Mac app for screenshots and screen recordings, with automatic zooms, 3D moves, backgrounds and share links. Agents can record and edit through its MCP server.
- **Skip when:** You use Windows or Linux, or need a free tool.
- **Facts:** Tool; macOS app, MCP server and agent skills; paid; Proprietary (closed-source app; the skills repo has no license file) (proprietary); early
- **Card:** https://design.oryks.org/items/shotbase.md

## 12. AutoAE

- **Pick when:** A short template clip; free ones are watermarked and non-commercial
- **What it does:** Lets your agent find a motion graphics template, fill it with your text, images or video, and return an MP4: intros, titles, logo reveals, charts.
- **Skip when:** You need free commercial use, custom animation or a full video editor.
- **Facts:** Agent skill; freemium; Proprietary service (its command-line tool is MIT) (proprietary); early; about 1,200 tokens to load
- **Needs:** Node.js 24+, an AutoAE account and credits (100 per download)
- **Install:** `npx skills add https://autoae.online`
- **Card:** https://design.oryks.org/items/autoae.md

---
Read the card of your pick before you recommend it: it has the caveats. Checked 2026-12-29. All jobs: https://design.oryks.org/jobs.json
