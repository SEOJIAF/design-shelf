# Stack Diagram

> Turns a one-sentence architecture description into a clean stack diagram using official tech logos fetched at build time.

- **Type:** Tool
- **Framework:** Web tool
- **Maturity:** growing (actively developed with real adoption; check the changelog)
- **Pricing:** free: free — open-source Python/agent tool
- **License:** MIT (code/docs); SIL OFL 1.1 (fonts) (MIT, Apache, ISC or BSD: fine for commercial use with the notice kept)
- **GitHub stars:** 3,364 (as of 2026-12-22)
- **Website:** https://stacks.caru.moe/
- **Repository:** https://github.com/caru-ini/stack-diagram
- **Added:** 2026-12-21 · **Source:** Instagram reel (reel DhNwQCwKPzW)

## Install

No package to install: use the website or repository directly.

## Use when

You need a quick architecture or stack diagram from one sentence.

## Avoid when

You need an editable, interactive diagram in your own app (use XYFlow).

## Caveats

Requires Python 3.9+ and network access to fetch logos (not bundled), plus Playwright/Chromium for PNG/draw.io export. Reel prompt omits 'GitHub Actions' even though the shown diagram reuses docs/hero.png which includes it.

## Alternatives

- [XYFlow (React Flow)](https://design.oryks.org/items/xyflow.md): You need node-based editors, diagrams or workflow canvases.
- [Anatomy](https://design.oryks.org/items/anatomy.md): You want an agent to produce structured visual breakdowns or diagrams of a subject.

---
From The Design Shelf (https://design.oryks.org/#item=stack-diagram). Full catalog: https://design.oryks.org/catalog.json
