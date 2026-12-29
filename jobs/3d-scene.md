# Build a 3D scene

For requests like: "3D hero", "interactive 3D model", "WebGL scene".

Wrong job? If a gradient or shader is enough: [Give a hero a live background](https://design.oryks.org/jobs/hero-background.md).

Listed by fit, not popularity. Compare each "Pick when" with this case and take the closest one that passes your stack, price, license and needs. "Default" is the pick when nothing else is closer.

## 1. React Three Fiber

- **Pick when:** Default in React
- **What it does:** Declarative React renderer for Three.js and WebGL scenes.
- **Skip when:** You are not using React (use Three.js directly).
- **Facts:** WebGL library; React; free; MIT; established
- **Install:** `npm i three @react-three/fiber`
- **Card:** https://design.oryks.org/items/react-three-fiber.md

## 2. Three.js

- **Pick when:** No React, or you need full control or WebGPU
- **What it does:** Foundational JavaScript 3D/WebGL/WebGPU library for interactive worlds, shaders, scenes, and spatial web graphics.
- **Skip when:** You are in React and want declarative scenes (use React Three Fiber), or only need a simple effect.
- **Facts:** WebGL library; JavaScript (WebGL, WebGPU); free; MIT; established
- **Install:** `npm i three`
- **Card:** https://design.oryks.org/items/three-js.md

## 3. Cobe

- **Pick when:** It is only a globe
- **What it does:** Tiny (~5 kB) WebGL shader globe for JS and React.
- **Skip when:** You need a full map or many data points.
- **Facts:** Shader library; JavaScript, React (WebGL); free; MIT; growing
- **Install:** `npm i cobe`
- **Card:** https://design.oryks.org/items/cobe.md

## 4. charles-3d-explainers (from Charles Skills)

- **Pick when:** It is a video explainer, not a live scene
- **What it does:** Makes cinematic 3D explainers and cutaways timed to a voiceover, in three.js.
- **Facts:** Agent skill; free; MIT; early; about 9,100 tokens to load
- **Needs:** Node, ffmpeg and Chrome
- **Install:** `npx skills add LemonFace0309/charles-skills --skill charles-3d-explainers`
- **Card:** https://design.oryks.org/items/charles-skills-charles-design-laws.md (covers the whole pack)

## 5. Blender

- **Pick when:** Make or edit the 3D model first
- **What it does:** Open-source 3D creation suite: modelling, animation, rendering and video editing in one desktop app.
- **Skip when:** You only need to show an existing model on a page, or want something that runs in the browser.
- **Facts:** Tool; Desktop app (Windows, macOS, Linux); free; GPL-3.0 (Blender as a whole) (conditions); established
- **Card:** https://design.oryks.org/items/blender.md

## 6. LUME

- **Pick when:** Experiments with 3D as HTML tags: still alpha
- **What it does:** HTML elements for 3D scenes drawn by the GPU: you write tags such as <lume-box> instead of scene code.
- **Skip when:** The site has to be stable, or you need a large community and many examples.
- **Facts:** WebGL library; Web components (any framework); free; MIT; experimental
- **Install:** `npm i lume`
- **Card:** https://design.oryks.org/items/lume.md

---
Read the card of your pick before you recommend it: it has the caveats. Checked 2026-12-29. All jobs: https://design.oryks.org/jobs.json
