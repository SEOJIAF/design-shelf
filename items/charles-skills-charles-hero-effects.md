# Charles Skills (charles-hero-effects)

> Adds live coded effects to a landing-page hero one at a time, so they stack: grainy gradient, prism glass, 3D parallax from a depth map, background text, 3D bend, brush stroke, clouds and god rays.

- **Type:** Agent skill
- **Framework:** Agent skill (Claude Code, Codex, vanilla HTML/WebGL2)
- **Maturity:** growing (actively developed with real adoption; check the changelog)
- **Pricing:** free: free — open source
- **License:** MIT (MIT, Apache, ISC, BSD or Unlicense: fine for commercial use with the notice kept)
- **GitHub stars:** 681 (as of 2026-12-24)
- **Website:** https://skills.sh/LemonFace0309/charles-skills
- **Repository:** https://github.com/LemonFace0309/charles-skills
- **Works on:** existing work
- **Gives you:** Effect code in your hero
- **Needs:** Node 20+ and Chrome to check; Python through uv for the image scripts
- **Context cost:** about 3,600 tokens to load, plus any reference files
- **Added:** 2026-12-22 · **Source:** Instagram reel (reel DffEWqKhKWo)

## Install

```sh
npx skills add LemonFace0309/charles-skills --skill charles-hero-effects
```

## Use when

The hero is designed but looks flat, and you want depth or shaders on top of the real photo or headline.

Suits requests like: "Make this hero pop", "Add clouds and god rays behind the headline"

## Avoid when

The page itself still needs designing, or you want a small npm component.

## Caveats

Visitors need WebGL2. Depth and cut-out steps download AI models (about 240 MB, or about 1.3 GB for cut-outs off macOS). Check that text stays readable.

## Choose something else when

- [Paper Shaders](https://design.oryks.org/items/paper-shaders.md): a ready shader background is enough
- [Shader Gradient](https://design.oryks.org/items/shader-gradient.md): you want one 3D gradient shared with Figma or Framer
- [React Three Fiber](https://design.oryks.org/items/react-three-fiber.md): you need a real 3D scene

## Jobs it is a candidate for

- [Give a hero a live background](https://design.oryks.org/jobs/hero-background.md)

---
From The Design Shelf (https://design.oryks.org/#item=charles-skills-charles-hero-effects). Full catalog: https://design.oryks.org/catalog.json
