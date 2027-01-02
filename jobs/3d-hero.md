# Build a 3D scene

Same page as https://design.oryks.org/jobs/3d-scene.md

"Text" is the skill itself, to read without installing. Best fit first: take the closest line that suits your stack, price and license. More on any of them: https://design.oryks.org/items/<name>.md, with the name in `code`.

1. **React Three Fiber** (`react-three-fiber`): Default in React. free, permissive, established.
2. **Three.js** (`three-js`): No React, or you need full control or WebGPU. free, permissive, established.
3. **Cobe** (`cobe`): It is only a globe. free, permissive, growing.
4. **charles-3d-explainers** (`charles-3d-explainers`): It is a video explainer, not a live scene. free, permissive, early, 9,100 tokens. [Text](https://raw.githubusercontent.com/LemonFace0309/charles-skills/main/skills/drops/charles-3d-explainers/SKILL.md)
5. **Blender** (`blender`): Make or edit the 3D model first. free, license: conditions, established.
6. **LUME** (`lume`): Experiments with 3D as HTML tags: still alpha. free, permissive, experimental.

Wrong job? If a gradient or shader is enough: [Give a hero a live background](https://design.oryks.org/jobs/hero-background.md).

## Details

For requests like: "3D hero", "interactive 3D model", "WebGL scene".

### 1. React Three Fiber

- **Pick when:** Default in React
- **What it does:** Declarative React renderer for Three.js and WebGL scenes.
- **Skip when:** You are not using React (use Three.js directly).
- **Facts:** WebGL library; React; free; MIT; established
- **Install:** `npm i three @react-three/fiber`
- **Page:** https://design.oryks.org/items/react-three-fiber.md

### 2. Three.js

- **Pick when:** No React, or you need full control or WebGPU
- **What it does:** Foundational JavaScript 3D/WebGL/WebGPU library for interactive worlds, shaders, scenes, and spatial web graphics.
- **Skip when:** You are in React and want declarative scenes (use React Three Fiber), or only need a simple effect.
- **Facts:** WebGL library; JavaScript (WebGL, WebGPU); free; MIT; established
- **Install:** `npm i three`
- **Page:** https://design.oryks.org/items/three-js.md

### 3. Cobe

- **Pick when:** It is only a globe
- **What it does:** Tiny (~5 kB) WebGL shader globe for JS and React.
- **Skip when:** You need a full map or many data points.
- **Facts:** Shader library; JavaScript, React (WebGL); free; MIT; growing
- **Install:** `npm i cobe`
- **Page:** https://design.oryks.org/items/cobe.md

### 4. charles-3d-explainers (from Charles Skills)

- **Pick when:** It is a video explainer, not a live scene
- **What it does:** Makes cinematic 3D explainers and cutaways timed to a voiceover, in three.js.
- **Facts:** Agent skill; free; MIT; early; about 9,100 tokens to load
- **Needs:** Node, ffmpeg and Chrome
- **Read without installing:** https://raw.githubusercontent.com/LemonFace0309/charles-skills/main/skills/drops/charles-3d-explainers/SKILL.md (5 reference files on its page)
- **Install:** `npx skills add LemonFace0309/charles-skills --skill charles-3d-explainers`
- **Page:** https://design.oryks.org/items/charles-3d-explainers.md

### 5. Blender

- **Pick when:** Make or edit the 3D model first
- **What it does:** Open-source 3D creation suite: modelling, animation, rendering and video editing in one desktop app.
- **Skip when:** You only need to show an existing model on a page, or want something that runs in the browser.
- **Facts:** Tool; Desktop app (Windows, macOS, Linux); free; GPL-3.0 (Blender as a whole) (conditions); established
- **Page:** https://design.oryks.org/items/blender.md

### 6. LUME

- **Pick when:** Experiments with 3D as HTML tags: still alpha
- **What it does:** HTML elements for 3D scenes drawn by the GPU: you write tags such as <lume-box> instead of scene code.
- **Skip when:** The site has to be stable, or you need a large community and many examples.
- **Facts:** WebGL library; Web components (any framework); free; MIT; experimental
- **Install:** `npm i lume`
- **Page:** https://design.oryks.org/items/lume.md

---
Read the page of your pick before you recommend it: it has the caveats. Checked 2027-01-02. All jobs: https://design.oryks.org/jobs.json
