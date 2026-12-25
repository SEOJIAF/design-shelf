# Caveman

> Cuts tokens by making an agent answer in very few words while keeping the technical facts. An optional local proxy also shrinks tool output.

- **Type:** Agent skill
- **Framework:** Agent skill, local proxy
- **Maturity:** established (widely used and stable; safe default)
- **Pricing:** freemium: freemium — skill free; Caveman Code $0–200/mo; platform from $0
- **License:** Apache-2.0 (MIT, Apache, ISC, BSD or Unlicense: fine for commercial use with the notice kept)
- **GitHub stars:** 128,576 (as of 2026-12-24)
- **Website:** https://caveman.so
- **Repository:** https://github.com/JuliusBrussee/caveman
- **Works on:** new work and existing work
- **Gives you:** Shorter replies; less tool output with the proxy
- **Needs:** nothing beyond the agent
- **Context cost:** about 1,200 tokens to load, plus any reference files
- **Added:** 2026-12-24 · **Source:** Instagram reel (reel DeumR-AE7Xy)

## Install

```sh
npx skills add JuliusBrussee/caveman -g
```

## Use when

Long agent sessions cost too much and short replies are fine.

Suits requests like: "Use fewer tokens", "Be brief from now on"

## Avoid when

You want explained answers, or your policy forbids a proxy or usage tracking.

## Caveats

The skill alone needs no proxy. The CLI sends usage stats by default, including your IP address, and this can be turned off.

## Choose something else when

- [Ponytail](https://design.oryks.org/items/ponytail.md): the problem is too much code, not too many words
- [Graphify](https://design.oryks.org/items/graphify.md): tokens go to exploring a big codebase

## Jobs it is a candidate for

- [Use fewer tokens or write less code](https://design.oryks.org/jobs/less-code.md)

---
From The Design Shelf (https://design.oryks.org/#item=caveman). Full catalog: https://design.oryks.org/catalog.json
