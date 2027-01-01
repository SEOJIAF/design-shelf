# Ola

> A tiny library that moves numbers smoothly to a new value: set the target and read the value on every frame.

- **Type:** Motion library
- **Framework:** JavaScript (any framework)
- **Maturity:** established (widely used and stable; safe default)
- **Pricing:** free: free — open-source MIT
- **License:** MIT (MIT, Apache, ISC, BSD, CC0 or Unlicense: fine for commercial use with the notice kept)
- **GitHub stars:** 2,300 (as of 2027-01-01)
- **Website:** https://github.com/franciscop/ola
- **Repository:** https://github.com/franciscop/ola
- **Added:** 2026-12-26 · **Source:** User link

## Install

```sh
npm i ola
```

## Use when

A position, chart value or canvas shape should glide when its number changes.

## Avoid when

You want a finished counter (use NumberFlow), or springs, gestures and timelines.

## Caveats

Only numbers: no DOM, timelines or scroll. You draw the result yourself.

## Alternatives

- [Shifty](https://design.oryks.org/items/shifty.md): You are building your own animation helper and need only the tween engine.
- [NumberFlow](https://design.oryks.org/items/numberflow.md): You want animated numbers, prices or counters.
- [Motion](https://design.oryks.org/items/motion.md): You need the standard React animation library for gestures, layout and exit animations.

## Jobs it is a candidate for

- [Animate text or numbers](https://design.oryks.org/jobs/text-numbers.md)

---
From The Design Shelf (https://design.oryks.org/#item=ola). Full catalog: https://design.oryks.org/catalog.json
