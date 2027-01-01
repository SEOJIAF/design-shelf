# NumberFlow

Same page as https://design.oryks.org/items/numberflow.md

> Zero-dependency animated, rolling number and currency component built on Intl.NumberFormat, for React, Vue, Svelte and plain JS.

- **Type:** Motion library
- **Framework:** React, Vue, Svelte, JavaScript
- **Maturity:** growing (actively developed with real adoption; check the changelog)
- **Pricing:** free: free — open-source MIT
- **License:** MIT (MIT, Apache, ISC, BSD, CC0 or Unlicense: fine for commercial use with the notice kept)
- **GitHub stars:** 7,914 (as of 2027-01-01)
- **Website:** https://number-flow.barvian.me
- **Repository:** https://github.com/barvian/number-flow
- **Added:** 2026-12-22 · **Source:** Scout research

## Install

```sh
npm i @number-flow/react
```

## Use when

You want animated numbers, prices or counters.

## Avoid when

You must support older browsers without modern CSS.

## Caveats

Needs modern CSS (linear(), mod()/round(), @property). Set explicit locales for SSR and use tabular-nums. Verified active by Scout research on 22 Dec 2026.

## Alternatives

- [Motion](https://design.oryks.org/items/motion.md): You need the standard React animation library for gestures, layout and exit animations.
- [Anime.js](https://design.oryks.org/items/anime-js.md): You want a lightweight engine for CSS, SVG and canvas animation.

## Jobs it is a candidate for

- [Show data in charts](https://design.oryks.org/jobs/charts.md)
- [Animate text or numbers](https://design.oryks.org/jobs/text-numbers.md)

## In stacks

- Dashboard (dashboard): KPI numbers

---
From The Design Shelf (https://design.oryks.org/#item=numberflow). Full catalog: https://design.oryks.org/catalog.json
