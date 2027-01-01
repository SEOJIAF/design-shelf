# Electrobun

> Builds small desktop apps in TypeScript with a web interface, using the system’s own browser engine. A simple app is about 1 MB.

- **Type:** Tool
- **Framework:** TypeScript, Rust, Go or Zig; any web framework
- **Maturity:** early (new or small; pin versions and expect change)
- **Pricing:** free: free — open-source MIT; optional hosting from $25 a month
- **License:** MIT (MIT, Apache, ISC, BSD, CC0 or Unlicense: fine for commercial use with the notice kept)
- **GitHub stars:** 13,172 (as of 2027-01-01)
- **Website:** https://electrobun.dev
- **Repository:** https://github.com/blackboardsh/electrobun
- **Added:** 2027-01-01 · **Source:** Scout research

## Install

```sh
curl -fsSL https://hutch.blackboard.sh/hutch/install.sh | sh
hutch electrobun init
```

## Use when

You want a small app like Tauri but would rather write TypeScript than Rust.

## Avoid when

You need a long track record (use Electron or Tauri).

## Caveats

Young: version 2 is new and examples for version 1 may not work. Its installer, Hutch, is a downloaded script, so read it before you run it.

## Alternatives

- [Tauri](https://design.oryks.org/items/tauri.md): You have a web UI and want a small, fast desktop app.
- [Electron](https://design.oryks.org/items/electron.md): You know web code, need the same rendering everywhere and want the most tools and examples.
- [Wails](https://design.oryks.org/items/wails.md): Your team writes Go and wants a web-style interface.

## Jobs it is a candidate for

- [Build a desktop app](https://design.oryks.org/jobs/desktop-app.md)

---
From The Design Shelf (https://design.oryks.org/#item=electrobun). Full catalog: https://design.oryks.org/catalog.json
