# Observable Plot

Same page as https://design.oryks.org/items/observable-plot.md

> Concise grammar-of-graphics SVG charting library for editorial and exploratory charts.

- **Type:** Data viz library
- **Framework:** JavaScript (SVG)
- **Maturity:** growing (actively developed with real adoption; check the changelog)
- **Pricing:** free: free — open-source ISC
- **License:** ISC (MIT, Apache, ISC, BSD, CC0 or Unlicense: fine for commercial use with the notice kept)
- **GitHub stars:** 5,470 (as of 2027-01-01)
- **Website:** https://observablehq.github.io/plot/
- **Repository:** https://github.com/observablehq/plot
- **Added:** 2026-12-22 · **Source:** Scout research

## Install

```sh
npm i @observablehq/plot
```

## Use when

You want concise editorial or exploratory charts.

## Avoid when

You need large datasets or rich interactivity (use Apache ECharts).

## Caveats

Imperative DOM/SVG output: wrap it in useRef + useEffect in React. Best suited to small datasets. Verified active by Scout research on 22 Dec 2026.

## Alternatives

- [Apache ECharts](https://design.oryks.org/items/apache-echarts.md): You need powerful charts that handle large datasets in any framework.
- [Evil Charts](https://design.oryks.org/items/evil-charts.md): You want animated, shadcn-styled charts in a React dashboard.

## Jobs it is a candidate for

- [Show data in charts](https://design.oryks.org/jobs/charts.md)

---
From The Design Shelf (https://design.oryks.org/#item=observable-plot). Full catalog: https://design.oryks.org/catalog.json
