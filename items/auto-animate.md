# AutoAnimate

Same page as https://design.oryks.org/items/autoanimate.md

> One-line, zero-config enter, exit and reorder animations for DOM lists; respects prefers-reduced-motion.

- **Type:** Motion library
- **Framework:** JavaScript, React, Vue, Svelte
- **Maturity:** established (widely used and stable; safe default)
- **Pricing:** free: free — open-source MIT
- **License:** MIT (MIT, Apache, ISC, BSD, CC0 or Unlicense: fine for commercial use with the notice kept)
- **GitHub stars:** 14,024 (as of 2027-01-01)
- **Website:** https://auto-animate.formkit.com
- **Repository:** https://github.com/formkit/auto-animate
- **Added:** 2026-12-22 · **Source:** Scout research

## Install

```sh
npm i @formkit/auto-animate
```

## Use when

You want list enter, exit and reorder animations with one line.

## Avoid when

You need control over each animation, or animate table rows.

## Caveats

Animates direct children only and needs stable keys. Breaks on native HTML <table>/<tr> rows. Verified active by Scout research on 22 Dec 2026.

## Alternatives

- [Motion](https://design.oryks.org/items/motion.md): You need the standard React animation library for gestures, layout and exit animations.

## Jobs it is a candidate for

- [Add icons, toasts or another small part](https://design.oryks.org/jobs/small-parts.md)
- [Choose an animation library](https://design.oryks.org/jobs/motion-library.md)

---
From The Design Shelf (https://design.oryks.org/#item=autoanimate). Full catalog: https://design.oryks.org/catalog.json
