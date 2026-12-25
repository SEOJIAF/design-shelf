# Lenis

> Lightweight smooth-scroll engine for editorial and WebGL sites (JS, React, Vue).

- **Type:** Motion library
- **Framework:** JavaScript, React, Vue
- **Maturity:** established (widely used and stable; safe default)
- **Pricing:** free: free — open-source MIT
- **License:** MIT (MIT, Apache, ISC, BSD or Unlicense: fine for commercial use with the notice kept)
- **GitHub stars:** 17,961 (as of 2026-12-24)
- **Website:** https://lenis.dev
- **Repository:** https://github.com/darkroomengineering/lenis
- **Added:** 2026-12-22 · **Source:** Scout research

## Install

```sh
npm i lenis
```

## Use when

You want smooth scrolling on editorial or WebGL sites.

## Avoid when

The site is an app or dashboard where native scrolling is better.

## Caveats

With GSAP ScrollTrigger use scrub: true, not scrub: 1. Can feel unnatural on touch devices. Disable it for prefers-reduced-motion. Verified active by Scout research on 22 Dec 2026.

## Alternatives

- [GSAP](https://design.oryks.org/items/gsap.md): You need timelines, scroll-driven choreography or SVG morphing at production quality.

## Jobs it is a candidate for

- [Choose an animation library](https://design.oryks.org/jobs/motion-library.md)

## In stacks

- Landing page (landing-page): Smooth scroll
- 3D hero (3d-hero): Smooth scroll

---
From The Design Shelf (https://design.oryks.org/#item=lenis). Full catalog: https://design.oryks.org/catalog.json
