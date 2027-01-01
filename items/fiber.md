# React Three Fiber

Same page as https://design.oryks.org/items/react-three-fiber.md

> Declarative React renderer for Three.js and WebGL scenes.

- **Type:** WebGL library
- **Framework:** React
- **Maturity:** established (widely used and stable; safe default)
- **Pricing:** free: free — open-source MIT
- **License:** MIT (MIT, Apache, ISC, BSD, CC0 or Unlicense: fine for commercial use with the notice kept)
- **GitHub stars:** 34,570 (as of 2027-01-01)
- **Website:** https://r3f.docs.pmnd.rs
- **Repository:** https://github.com/pmndrs/react-three-fiber
- **Added:** 2026-12-22 · **Source:** Scout research

## Install

```sh
npm i three @react-three/fiber
```

## Use when

You need 3D scenes inside a React app.

## Avoid when

You are not using React (use Three.js directly).

## Caveats

v9 requires React 19; check drei and postprocessing peer deps. <Canvas> needs 'use client' in RSC/Next.js. Verified active by Scout research on 22 Dec 2026.

## Alternatives

- [Three.js](https://design.oryks.org/items/three-js.md): You need full control over a 3D scene, shaders or WebGPU in plain JS.
- [Cobe](https://design.oryks.org/items/cobe.md): You want a light rotating globe for a hero section.

## Jobs it is a candidate for

- [Build a 3D scene](https://design.oryks.org/jobs/3d-scene.md)

## In stacks

- 3D hero (3d-hero): 3D in React

---
From The Design Shelf (https://design.oryks.org/#item=react-three-fiber). Full catalog: https://design.oryks.org/catalog.json
