# Tauri

> Turns a web interface into a small desktop app for Windows, macOS and Linux, and also iOS and Android. It uses the browser engine already on the computer, so an app can start at about 600 KB.

- **Type:** Tool
- **Framework:** Any web framework; Rust
- **Maturity:** established (widely used and stable; safe default)
- **Pricing:** free: free — open-source
- **License:** Apache-2.0 OR MIT (MIT, Apache, ISC, BSD, CC0 or Unlicense: fine for commercial use with the notice kept)
- **GitHub stars:** 114,458 (as of 2027-01-01)
- **Website:** https://tauri.app
- **Repository:** https://github.com/tauri-apps/tauri
- **Added:** 2027-01-01 · **Source:** Scout research

## Install

```sh
npm create tauri-app@latest
```

## Use when

You have a web UI and want a small, fast desktop app.

## Avoid when

Every user must see exactly the same rendering, or nobody can touch Rust (use Electron).

## Caveats

The background part is written in Rust. Each system has its own browser engine, so test the design on all of them. Signing for macOS and Windows needs your own certificates.

## Alternatives

- [Electron](https://design.oryks.org/items/electron.md): You know web code, need the same rendering everywhere and want the most tools and examples.
- [Electrobun](https://design.oryks.org/items/electrobun.md): You want a small app like Tauri but would rather write TypeScript than Rust.
- [Wails](https://design.oryks.org/items/wails.md): Your team writes Go and wants a web-style interface.

## Jobs it is a candidate for

- [Build a desktop app](https://design.oryks.org/jobs/desktop-app.md)

---
From The Design Shelf (https://design.oryks.org/#item=tauri). Full catalog: https://design.oryks.org/catalog.json
