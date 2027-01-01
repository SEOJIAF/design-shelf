# Shifty

> A small tweening engine in TypeScript with promises and playback control, meant as a base for your own animation tools.

- **Type:** Motion library
- **Framework:** TypeScript / JavaScript (any framework)
- **Maturity:** established (widely used and stable; safe default)
- **Pricing:** free: free — open-source MIT
- **License:** MIT (MIT, Apache, ISC, BSD, CC0 or Unlicense: fine for commercial use with the notice kept)
- **GitHub stars:** 1,969 (as of 2027-01-01)
- **Website:** https://jeremyckahn.github.io/shifty/doc/
- **Repository:** https://github.com/jeremyckahn/shifty
- **Added:** 2026-12-26 · **Source:** User link

## Install

```sh
npm i shifty
```

## Use when

You are building your own animation helper and need only the tween engine.

## Avoid when

You want ready DOM, scroll or layout animation (use Motion, GSAP or Anime.js).

## Caveats

Low-level: you apply each value to the page yourself. It calls itself the fastest TypeScript engine; we have not tested that.

## Alternatives

- [Anime.js](https://design.oryks.org/items/anime-js.md): You want a lightweight engine for CSS, SVG and canvas animation.
- [Ola](https://design.oryks.org/items/ola.md): A position, chart value or canvas shape should glide when its number changes.
- [Motion](https://design.oryks.org/items/motion.md): You need the standard React animation library for gestures, layout and exit animations.

## Jobs it is a candidate for

- [Choose an animation library](https://design.oryks.org/jobs/motion-library.md)

---
From The Design Shelf (https://design.oryks.org/#item=shifty). Full catalog: https://design.oryks.org/catalog.json
