# Cobe

> Tiny (~5 kB) WebGL shader globe for JS and React.

- **Type:** Shader library
- **Framework:** JavaScript, React (WebGL)
- **Maturity:** growing (actively developed with real adoption; check the changelog)
- **Pricing:** free: free — open-source MIT
- **License:** MIT (MIT, Apache, ISC, BSD, CC0 or Unlicense: fine for commercial use with the notice kept)
- **GitHub stars:** 6,150 (as of 2027-01-01)
- **Website:** https://cobe.vercel.app
- **Repository:** https://github.com/shuding/cobe
- **Added:** 2026-12-22 · **Source:** Scout research

## Install

```sh
npm i cobe
```

## Use when

You want a light rotating globe for a hero section.

## Avoid when

You need a full map or many data points.

## Caveats

Multiply size by devicePixelRatio for Retina. Keep markers under about 15–20. Always call globe.destroy(). Verified active by Scout research on 22 Dec 2026.

## Alternatives

- [React Three Fiber](https://design.oryks.org/items/react-three-fiber.md): You need 3D scenes inside a React app.
- [Paper Shaders](https://design.oryks.org/items/paper-shaders.md): You need lightweight shader backgrounds such as mesh gradients without a 3D library.

## Jobs it is a candidate for

- [Give a hero a live background](https://design.oryks.org/jobs/hero-background.md)
- [Build a 3D scene](https://design.oryks.org/jobs/3d-scene.md)

## In stacks

- 3D hero (3d-hero): Globe

---
From The Design Shelf (https://design.oryks.org/#item=cobe). Full catalog: https://design.oryks.org/catalog.json
