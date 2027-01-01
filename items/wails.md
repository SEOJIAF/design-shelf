# Wails

> Builds desktop apps with Go behind a web interface, packed into one file. Your page can call Go functions directly.

- **Type:** Tool
- **Framework:** Go; any web framework
- **Maturity:** established (widely used and stable; safe default)
- **Pricing:** free: free — open-source MIT
- **License:** MIT (MIT, Apache, ISC, BSD, CC0 or Unlicense: fine for commercial use with the notice kept)
- **GitHub stars:** 37,479 (as of 2027-01-01)
- **Website:** https://wails.io
- **Repository:** https://github.com/wailsapp/wails
- **Added:** 2027-01-01 · **Source:** Scout research

## Install

```sh
go install github.com/wailsapp/wails/v3/cmd/wails3@latest
```

## Use when

Your team writes Go and wants a web-style interface.

## Avoid when

You do not use Go (use Tauri or Electron).

## Caveats

Versions 2 and 3 are both supported and differ a lot, so check which one a guide is for. It uses the system’s browser engine: test on each system.

## Alternatives

- [Tauri](https://design.oryks.org/items/tauri.md): You have a web UI and want a small, fast desktop app.
- [Electron](https://design.oryks.org/items/electron.md): You know web code, need the same rendering everywhere and want the most tools and examples.
- [Electrobun](https://design.oryks.org/items/electrobun.md): You want a small app like Tauri but would rather write TypeScript than Rust.

## Jobs it is a candidate for

- [Build a desktop app](https://design.oryks.org/jobs/desktop-app.md)

---
From The Design Shelf (https://design.oryks.org/#item=wails). Full catalog: https://design.oryks.org/catalog.json
