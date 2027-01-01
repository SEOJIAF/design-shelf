# 3D hero stack

> A hero section with a real-time 3D or WebGL centrepiece. One pick per role. Drop what your project does not need or already has.

This site is a catalog to pick tools from, not a style to copy. Take the look of your work from the brief, the project and the tool you pick, never from this site.

1. **3D in React: [React Three Fiber](https://design.oryks.org/items/react-three-fiber.md).** Declarative Three.js scenes inside a React page. free; MIT; established. Install: `npm i three @react-three/fiber`.
2. **3D engine: [Three.js](https://design.oryks.org/items/three-js.md).** The engine underneath, for custom shaders and WebGPU. free; MIT; established. Install: `npm i three`.
3. **Globe: [Cobe](https://design.oryks.org/items/cobe.md).** A 5 kB WebGL globe when a full scene is overkill. free; MIT; growing. Install: `npm i cobe`.
4. **Scroll choreography: [GSAP](https://design.oryks.org/items/gsap.md).** Ties camera and scene changes to scroll. free; Proprietary — Webflow Standard 'No Charge' License (proprietary); established. Install: `npm i gsap`.
5. **Smooth scroll: [Lenis](https://design.oryks.org/items/lenis.md).** Keeps scroll-linked 3D smooth. free; MIT; established. Install: `npm i lenis`. Skill text: https://raw.githubusercontent.com/darkroomengineering/lenis/main/skills/lenis/SKILL.md
6. **Inspiration: [Awwwards](https://design.oryks.org/items/awwwards.md).** High-craft 3D and WebGL references. free; Proprietary gallery (free to browse) (proprietary); established.

## Watch out

- **React Three Fiber:** v9 requires React 19; check drei and postprocessing peer deps. <Canvas> needs 'use client' in RSC/Next.js. Verified active by Scout research on 22 Dec 2026.
- **Three.js:** High bundle size/GPU footprint if unoptimized; steep learning curve compared to drop-in components.
- **Cobe:** Multiply size by devicePixelRatio for Retina. Keep markers under about 15–20. Always call globe.destroy(). Verified active by Scout research on 22 Dec 2026.
- **GSAP:** NOT OSI open source — governed by Webflow's Standard 'No Charge' License (prohibits competing visual no-code animation builders).
- **Lenis:** With GSAP ScrollTrigger use scrub: true, not scrub: 1. Can feel unnatural on touch devices. Disable it for prefers-reduced-motion. Verified active by Scout research on 22 Dec 2026.
- **Awwwards:** Returned HTTP 403 to curl WAF (loads cleanly in browser). High-visual SOTD sites are not always accessibility/conversion baselines.

---
Same stack for people: https://design.oryks.org/?stack=3d-hero. Checked 2027-01-01. Other stacks: [Landing page](https://design.oryks.org/stacks/landing-page.md), [Dashboard](https://design.oryks.org/stacks/dashboard.md), [Design system](https://design.oryks.org/stacks/design-system.md), [AI app UI](https://design.oryks.org/stacks/ai-app-ui.md), [Agent design review](https://design.oryks.org/stacks/agent-design-review.md).
