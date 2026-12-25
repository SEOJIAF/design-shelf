# Shader Gradient

> Customizable 3D moving mesh and shader gradients for React, Framer and Figma.

- **Type:** Shader library
- **Framework:** React (R3F/Three.js), Framer, Figma
- **Maturity:** established (widely used and stable; safe default)
- **Pricing:** free: free — open source
- **License:** MIT (claimed in README/npm; no root LICENSE file) (no clear license: ask before shipping anything from it)
- **GitHub stars:** 3,426 (as of 2026-12-24)
- **Website:** https://shadergradient.co
- **Repository:** https://github.com/ruucm/shadergradient
- **Added:** 2026-12-22 · **Source:** Instagram reel (reel DffEWqKhKWo)

## Install

```sh
npm i @shadergradient/react @react-three/fiber three three-stdlib camera-controls
```

## Use when

You want smooth animated 3D gradient heroes shared across Figma, Framer and React.

## Avoid when

You need zero-dependency shaders or non-gradient textures (halftone, dither, fluted glass, ASCII).

## Caveats

Companion match to the reel. Heavy peer dependencies (three, @react-three/fiber). Next.js 15 App Router needs React 19, R3F v9 and Three 0.158 or later. GitHub shows no standalone LICENSE file.

## Alternatives

- [Paper Shaders](https://design.oryks.org/items/paper-shaders.md): You need lightweight shader backgrounds such as mesh gradients without a 3D library.
- [Charles Skills (charles-hero-effects)](https://design.oryks.org/items/charles-skills-charles-hero-effects.md): The hero is designed but looks flat, and you want depth or shaders on top of the real photo or headline.
- [Three.js](https://design.oryks.org/items/three-js.md): You need full control over a 3D scene, shaders or WebGPU in plain JS.

## Jobs it is a candidate for

- [Give a hero a live background](https://design.oryks.org/jobs/hero-background.md)

---
From The Design Shelf (https://design.oryks.org/#item=shader-gradient). Full catalog: https://design.oryks.org/catalog.json
