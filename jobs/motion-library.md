# Choose an animation library

For requests like: "animate in React", "scroll animations", "which animation library".

Wrong job? If the library is there and the motion feels wrong: [Make motion feel right](https://design.oryks.org/jobs/motion-craft.md). If you want finished components: [Use ready animated components](https://design.oryks.org/jobs/animated-components.md).

Listed by fit, not popularity. Compare each "Pick when" with this case and take the closest one that passes your stack, price, license and needs. "Default" is the pick when nothing else is closer.

## 1. Motion

- **Pick when:** Default for React: gestures, layout and exit animation
- **What it does:** React animation library (motion/react), previously Framer Motion; used across dqnamo Lab.
- **Skip when:** You need heavy timeline or scroll choreography (GSAP is stronger).
- **Facts:** Motion library; React, JavaScript; freemium; MIT; established
- **Install:** `npm i motion`
- **Card:** https://design.oryks.org/items/motion.md

## 2. GSAP

- **Pick when:** Timelines, scroll-driven scenes or SVG morphing, in any framework
- **What it does:** Industry-standard JavaScript animation engine (v3.15.1) for timelines, scroll choreography, SVG, and UI motion.
- **Skip when:** A few hover or enter transitions are enough (CSS or Motion is lighter).
- **Facts:** Motion library; JavaScript (any framework); free; Proprietary — Webflow Standard 'No Charge' License (proprietary); established
- **Install:** `npm i gsap`
- **Card:** https://design.oryks.org/items/gsap.md

## 3. Anime.js

- **Pick when:** A light engine without React
- **What it does:** Lightweight JavaScript animation engine (v5.1.0) for CSS, SVG, HTML, WebGL, WebGPU and Canvas2D, with a companion visual editor.
- **Skip when:** You are in React and want declarative animation (use Motion).
- **Facts:** Motion library; JavaScript (any framework); freemium; MIT (core); commercial license for the Editor Kit (open-core); established
- **Install:** `npm i animejs`
- **Card:** https://design.oryks.org/items/anime-js.md

## 4. AutoAnimate

- **Pick when:** Only lists need to animate
- **What it does:** One-line, zero-config enter, exit and reorder animations for DOM lists; respects prefers-reduced-motion.
- **Skip when:** You need control over each animation, or animate table rows.
- **Facts:** Motion library; JavaScript, React, Vue, Svelte; free; MIT; established
- **Install:** `npm i @formkit/auto-animate`
- **Card:** https://design.oryks.org/items/autoanimate.md

## 5. Lenis

- **Pick when:** You want smooth scrolling; pairs with GSAP
- **What it does:** Lightweight smooth-scroll engine for editorial and WebGL sites (JS, React, Vue).
- **Skip when:** The site is an app or dashboard where native scrolling is better.
- **Facts:** Motion library; JavaScript, React, Vue; free; MIT; established
- **Install:** `npm i lenis`
- **Card:** https://design.oryks.org/items/lenis.md

---
Read the card of your pick before you recommend it: it has the caveats. Checked 2026-12-25. All jobs: https://design.oryks.org/jobs.json
