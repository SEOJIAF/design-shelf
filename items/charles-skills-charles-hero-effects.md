# Charles Skills (charles-hero-effects)

> AI coding agent skill for stacking live hero background effects (grainy gradients, fluted/prism glass, 3D parallax, clouds, god rays, halftone, dithering, water caustics) in HTML/WebGL2.

- **Type:** Agent skill
- **Framework:** Agent skill (Claude Code, Codex, vanilla HTML/WebGL2)
- **Maturity:** growing (actively developed with real adoption; check the changelog)
- **Pricing:** free: free — open source
- **License:** MIT (MIT, Apache, ISC or BSD: fine for commercial use with the notice kept)
- **GitHub stars:** 681 (as of 2026-12-24)
- **Website:** https://skills.sh/LemonFace0309/charles-skills
- **Repository:** https://github.com/LemonFace0309/charles-skills
- **Added:** 2026-12-22 · **Source:** Instagram reel (reel DffEWqKhKWo)

## Install

```sh
npx skills add LemonFace0309/charles-skills --skill charles-hero-effects
```

## Use when

You want layered, mobile-checked hero background effects staged in plain HTML/WebGL2.

## Avoid when

You want a lightweight npm-only dependency, or the overlay would hurt the readability of finished photography.

## Caveats

Companion match: the reel names 22 techniques but no library. Requires WebGL2, Node 20+, Chrome with playwright-core, and uv/Python for depth maps (about 240 MB PyTorch, or about 1.3 GB rembg off macOS).

## Alternatives

- [Shader Gradient](https://design.oryks.org/items/shader-gradient.md): You want smooth animated 3D gradient heroes shared across Figma, Framer and React.
- [Paper Shaders](https://design.oryks.org/items/paper-shaders.md): You need lightweight shader backgrounds such as mesh gradients without a 3D library.
- [Charles Skills (charles-ux-animation)](https://design.oryks.org/items/charles-skills-charles-ux-animation.md): You want an agent to apply concrete micro-interaction rules to UI animation.

---
From The Design Shelf (https://design.oryks.org/#item=charles-skills-charles-hero-effects). Full catalog: https://design.oryks.org/catalog.json
