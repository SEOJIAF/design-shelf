# Give a hero a live background

For requests like: "shader background", "animated gradient", "make this hero pop".

Wrong job? If it needs a real 3D object: [Build a 3D scene](https://design.oryks.org/jobs/3d-scene.md).

Listed by fit, not popularity. Compare each "Pick when" with this case and take the closest one that passes your stack, price, license and needs. "Default" is the pick when nothing else is closer.

## 1. Paper Shaders

- **Pick when:** Default: light shader gradients, no 3D library
- **What it does:** Zero-dependency HTML canvas / WebGL shader components for React and vanilla JS (mesh gradients, dot orbits, god rays, liquid metal, noise).
- **Skip when:** You need a full 3D scene (use Three.js or React Three Fiber).
- **Facts:** Shader library; React, vanilla JS (WebGL); free; Apache-2.0; growing
- **Install:** `npm i @paper-design/shaders-react`
- **Card:** https://design.oryks.org/items/paper-shaders.md

## 2. Shader Gradient

- **Pick when:** A 3D gradient you also use in Figma or Framer
- **What it does:** Customizable 3D moving mesh and shader gradients for React, Framer and Figma.
- **Skip when:** You need zero-dependency shaders or non-gradient textures (halftone, dither, fluted glass, ASCII).
- **Facts:** Shader library; React (R3F/Three.js), Framer, Figma; free; MIT (claimed in README/npm; no root LICENSE file) (unclear); established
- **Install:** `npm i @shadergradient/react @react-three/fiber three three-stdlib camera-controls`
- **Card:** https://design.oryks.org/items/shader-gradient.md

## 3. Charles Skills (charles-hero-effects)

- **Pick when:** Several effects over your own photo and headline
- **What it does:** Adds live coded effects to a landing-page hero one at a time, so they stack: grainy gradient, prism glass, 3D parallax from a depth map, background text, 3D bend, brush stroke, clouds and god rays.
- **Skip when:** The page itself still needs designing, or you want a small npm component.
- **Facts:** Agent skill; free; MIT; growing; about 3,600 tokens to load
- **Needs:** Node 20+ and Chrome to check; Python through uv for the image scripts
- **Install:** `npx skills add LemonFace0309/charles-skills --skill charles-hero-effects`
- **Card:** https://design.oryks.org/items/charles-skills-charles-hero-effects.md

## 4. Cobe

- **Pick when:** A small rotating globe
- **What it does:** Tiny (~5 kB) WebGL shader globe for JS and React.
- **Skip when:** You need a full map or many data points.
- **Facts:** Shader library; JavaScript, React (WebGL); free; MIT; growing
- **Install:** `npm i cobe`
- **Card:** https://design.oryks.org/items/cobe.md

## 5. React Bits

- **Pick when:** Ready React backgrounds
- **What it does:** Preferred interactive React UI & animation components (from team memory).
- **Skip when:** You need a sober enterprise look.
- **Facts:** UI library; React; price not listed; MIT + Commons Clause (conditions); established
- **Card:** https://design.oryks.org/items/react-bits.md

## 6. GetLayers AI Design Tools

- **Pick when:** You want to tune an effect by eye, then hand it to the agent
- **What it does:** Suite of 32 free browser-based visual/motion generators (custom cursors, spring text, shaders, ASCII, dither) exporting copyable AI prompts.
- **Skip when:** You need drop-in component code.
- **Facts:** Tool; Browser generators → AI prompts; free; Proprietary (commercial license; no resale/scraping) (proprietary); growing
- **Card:** https://design.oryks.org/items/getlayers-tools.md

## 7. Cloud Lab

- **Pick when:** Volumetric clouds
- **What it does:** Interactive WebGL/JS volumetric cloud & atmosphere simulation demo.
- **Skip when:** You need a maintained, packaged component.
- **Facts:** Creative coding; JavaScript (WebGL); free; MIT; early
- **Card:** https://design.oryks.org/items/cloud-lab.md

## 8. ascii.rest

- **Pick when:** ASCII art motion
- **What it does:** Collection of 245 interactive ASCII art / motion pieces in TypeScript.
- **Skip when:** The product needs a polished corporate tone.
- **Facts:** Creative coding; TypeScript; free; MIT; early
- **Card:** https://design.oryks.org/items/ascii-rest.md

## 9. css-doodle

- **Pick when:** Generative patterns in CSS only
- **What it does:** Web component (v0.76.0) for drawing generative patterns and textures with CSS rules.
- **Skip when:** You need precise, data-driven graphics.
- **Facts:** Creative coding; Web component (CSS); free; MPL-2.0 (weak file-level copyleft — NOT MIT) (conditions); established
- **Install:** `npm i css-doodle`
- **Card:** https://design.oryks.org/items/css-doodle.md

## 10. GLSL Studies

- **Pick when:** You write shaders and want examples
- **What it does:** 1,000 animated GLSL shader studies (653 procedural + 347 Shader Skills showcases) for visual texture and effects.
- **Skip when:** You need a packaged, drop-in component.
- **Facts:** Shader library; GLSL; free; MIT; early
- **Card:** https://design.oryks.org/items/glsl-studies.md

---
Read the card of your pick before you recommend it: it has the caveats. Checked 2026-12-25. All jobs: https://design.oryks.org/jobs.json
