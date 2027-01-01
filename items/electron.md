# Electron

> Builds desktop apps for Windows, macOS and Linux from web code, with its own copy of Chromium and Node.js. The app looks the same everywhere.

- **Type:** Tool
- **Framework:** JavaScript, TypeScript, any web framework
- **Maturity:** established (widely used and stable; safe default)
- **Pricing:** free: free — open-source MIT
- **License:** MIT (MIT, Apache, ISC, BSD, CC0 or Unlicense: fine for commercial use with the notice kept)
- **GitHub stars:** 124,740 (as of 2027-01-01)
- **Website:** https://www.electronjs.org
- **Repository:** https://github.com/electron/electron
- **Added:** 2027-01-01 · **Source:** Scout research

## Install

```sh
npm i -D electron
```

## Use when

You know web code, need the same rendering everywhere and want the most tools and examples.

## Avoid when

Download size or memory matters most (use Tauri or Electrobun).

## Caveats

Every app ships a whole browser, so downloads are large and memory use is high. Update often, because Chromium security fixes arrive through Electron releases.

## Alternatives

- [Tauri](https://design.oryks.org/items/tauri.md): You have a web UI and want a small, fast desktop app.
- [Electrobun](https://design.oryks.org/items/electrobun.md): You want a small app like Tauri but would rather write TypeScript than Rust.
- [Wails](https://design.oryks.org/items/wails.md): Your team writes Go and wants a web-style interface.

## Jobs it is a candidate for

- [Build a desktop app](https://design.oryks.org/jobs/desktop-app.md)

---
From The Design Shelf (https://design.oryks.org/#item=electron). Full catalog: https://design.oryks.org/catalog.json
