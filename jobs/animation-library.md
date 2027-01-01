# Choose an animation library

Same page as https://design.oryks.org/jobs/motion-library.md

Best fit first: take the closest line that suits your stack, price and license. More on any of them: https://design.oryks.org/items/<name>.md, with the name in `code`.

1. **Motion** (`motion`): Default for React: gestures, layout and exit animation. freemium, permissive, established.
2. **GSAP** (`gsap`): Timelines, scroll-driven scenes or SVG morphing, in any framework. free, license: proprietary, established.
3. **Anime.js** (`anime-js`): A light engine without React. freemium, license: open-core, established.
4. **AutoAnimate** (`autoanimate`): Only lists need to animate. free, permissive, established.
5. **Lenis** (`lenis`): You want smooth scrolling; pairs with GSAP. free, permissive, established.
6. **Lottie for Web** (`lottie-web`): Play an animation made in After Effects. free, permissive, established.
7. **Shifty** (`shifty`): Only a tween engine, to build your own tool on. free, permissive, established.
8. **TweenJS** (`tweenjs`): Only for an existing CreateJS project: no longer maintained. free, permissive, established.

Wrong job? If the library is there and the motion feels wrong: [Make motion feel right](https://design.oryks.org/jobs/motion-craft.md). If you want finished components: [Use ready animated components](https://design.oryks.org/jobs/animated-components.md).

## Details

For requests like: "animate in React", "scroll animations", "which animation library".

### 1. Motion

- **Pick when:** Default for React: gestures, layout and exit animation
- **What it does:** React animation library (motion/react), previously Framer Motion; used across dqnamo Lab.
- **Skip when:** You need heavy timeline or scroll choreography (GSAP is stronger).
- **Facts:** Motion library; React, JavaScript; freemium; MIT; established
- **Install:** `npm i motion`
- **Page:** https://design.oryks.org/items/motion.md

### 2. GSAP

- **Pick when:** Timelines, scroll-driven scenes or SVG morphing, in any framework
- **What it does:** Industry-standard JavaScript animation engine (v3.15.1) for timelines, scroll choreography, SVG, and UI motion.
- **Skip when:** A few hover or enter transitions are enough (CSS or Motion is lighter).
- **Facts:** Motion library; JavaScript (any framework); free; Proprietary — Webflow Standard 'No Charge' License (proprietary); established
- **Install:** `npm i gsap`
- **Page:** https://design.oryks.org/items/gsap.md

### 3. Anime.js

- **Pick when:** A light engine without React
- **What it does:** Lightweight JavaScript animation engine (v5.1.0) for CSS, SVG, HTML, WebGL, WebGPU and Canvas2D, with a companion visual editor.
- **Skip when:** You are in React and want declarative animation (use Motion).
- **Facts:** Motion library; JavaScript (any framework); freemium; MIT (core); commercial license for the Editor Kit (open-core); established
- **Install:** `npm i animejs`
- **Page:** https://design.oryks.org/items/anime-js.md

### 4. AutoAnimate

- **Pick when:** Only lists need to animate
- **What it does:** One-line, zero-config enter, exit and reorder animations for DOM lists; respects prefers-reduced-motion.
- **Skip when:** You need control over each animation, or animate table rows.
- **Facts:** Motion library; JavaScript, React, Vue, Svelte; free; MIT; established
- **Install:** `npm i @formkit/auto-animate`
- **Page:** https://design.oryks.org/items/autoanimate.md

### 5. Lenis

- **Pick when:** You want smooth scrolling; pairs with GSAP
- **What it does:** Lightweight smooth-scroll engine for editorial and WebGL sites (JS, React, Vue).
- **Skip when:** The site is an app or dashboard where native scrolling is better.
- **Facts:** Motion library; JavaScript, React, Vue; free; MIT; established
- **Its agent skill:** https://raw.githubusercontent.com/darkroomengineering/lenis/main/skills/lenis/SKILL.md
- **Install:** `npm i lenis`
- **Page:** https://design.oryks.org/items/lenis.md

### 6. Lottie for Web

- **Pick when:** Play an animation made in After Effects
- **What it does:** Plays Adobe After Effects animations on the web, exported as JSON with the Bodymovin plugin.
- **Skip when:** Nobody uses After Effects, or the motion is simple enough to write in code.
- **Facts:** Motion library; JavaScript (any framework); free; MIT; established
- **Install:** `npm i lottie-web`
- **Page:** https://design.oryks.org/items/lottie-web.md

### 7. Shifty

- **Pick when:** Only a tween engine, to build your own tool on
- **What it does:** A small tweening engine in TypeScript with promises and playback control, meant as a base for your own animation tools.
- **Skip when:** You want ready DOM, scroll or layout animation (use Motion, GSAP or Anime.js).
- **Facts:** Motion library; TypeScript / JavaScript (any framework); free; MIT; established
- **Install:** `npm i shifty`
- **Page:** https://design.oryks.org/items/shifty.md

### 8. TweenJS

- **Pick when:** Only for an existing CreateJS project: no longer maintained
- **What it does:** The tweening library of the CreateJS suite: chained tweens for object properties and CSS, made to work with EaselJS.
- **Skip when:** You are starting something new: choose Anime.js, GSAP or Motion.
- **Facts:** Motion library; JavaScript (CreateJS); free; MIT; established
- **Install:** `npm i tweenjs`
- **Page:** https://design.oryks.org/items/tweenjs.md

---
Read the page of your pick before you recommend it: it has the caveats. Checked 2027-01-01. All jobs: https://design.oryks.org/jobs.json
