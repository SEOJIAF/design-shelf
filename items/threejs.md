# Three.js

Same page as https://design.oryks.org/items/three-js.md

> Foundational JavaScript 3D/WebGL/WebGPU library for interactive worlds, shaders, scenes, and spatial web graphics.

- **Type:** WebGL library
- **Framework:** JavaScript (WebGL, WebGPU)
- **Maturity:** established (widely used and stable; safe default)
- **Pricing:** free: free — open-source MIT JavaScript 3D library
- **License:** MIT (MIT, Apache, ISC, BSD, CC0 or Unlicense: fine for commercial use with the notice kept)
- **GitHub stars:** 121,915 (as of 2027-01-01)
- **Website:** https://threejs.org/
- **Repository:** https://github.com/mrdoob/three.js
- **Added:** 2026-12-21 · **Source:** Instagram reel (reel DhNirg5qY40)

## Install

```sh
npm i three
```

## Use when

You need full control over a 3D scene, shaders or WebGPU in plain JS.

## Avoid when

You are in React and want declarative scenes (use React Three Fiber), or only need a simple effect.

## Caveats

High bundle size/GPU footprint if unoptimized; steep learning curve compared to drop-in components.

## Alternatives

- [React Three Fiber](https://design.oryks.org/items/react-three-fiber.md): You need 3D scenes inside a React app.
- [Paper Shaders](https://design.oryks.org/items/paper-shaders.md): You need lightweight shader backgrounds such as mesh gradients without a 3D library.

## Jobs it is a candidate for

- [Build a 3D scene](https://design.oryks.org/jobs/3d-scene.md)

## In stacks

- 3D hero (3d-hero): 3D engine

---
From The Design Shelf (https://design.oryks.org/#item=three-js). Full catalog: https://design.oryks.org/catalog.json
