# Caveman

> Skill and local proxy that cut tokens by shortening agent answers and tool output.

- **Type:** Agent skill
- **Framework:** Agent skill, local proxy
- **Maturity:** established (widely used and stable; safe default)
- **Pricing:** freemium: freemium — skill free; Caveman Code $0–200/mo; platform from $0
- **License:** Apache-2.0 (MIT, Apache, ISC or BSD: fine for commercial use with the notice kept)
- **GitHub stars:** 128,576 (as of 2026-12-24)
- **Website:** https://caveman.so
- **Repository:** https://github.com/JuliusBrussee/caveman
- **Added:** 2026-12-24 · **Source:** Instagram reel (reel DeumR-AE7Xy)

## Install

```sh
npx skills add JuliusBrussee/caveman -g
```

## Use when

Long agent sessions cost too much and terse replies are fine.

## Avoid when

You need full explanations, or cannot allow default usage tracking.

## Caveats

The CLI sends usage stats, including your IP address, by default.

## Alternatives

- [Ponytail](https://design.oryks.org/items/ponytail.md): Your agent over-builds and you want smaller diffs.
- [Karpathy-Inspired Guidelines (andrej-karpathy-skills)](https://design.oryks.org/items/andrej-karpathy-skills.md): You want a short set of coding rules to drop into a project.

---
From The Design Shelf (https://design.oryks.org/#item=caveman). Full catalog: https://design.oryks.org/catalog.json
