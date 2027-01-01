# Avalonia

> Builds .NET apps for Windows, macOS, Linux, phones and the web from one codebase. It feels familiar if you know WPF, and draws its own controls.

- **Type:** UI library
- **Framework:** C#, .NET, XAML
- **Maturity:** established (widely used and stable; safe default)
- **Pricing:** freemium: freemium — framework free; Plus €299 and Pro €899 per person a year
- **License:** MIT (framework; the Plus and Pro tools are commercial) (open core or partly restricted: check which parts are commercial)
- **GitHub stars:** 32,016 (as of 2027-01-01)
- **Website:** https://avaloniaui.net
- **Repository:** https://github.com/AvaloniaUI/Avalonia
- **Added:** 2027-01-01 · **Source:** Scout research

## Install

```sh
dotnet new install Avalonia.Templates
dotnet new avalonia.app -o MyApp
```

## Use when

Your team knows .NET and the app must run on more than Windows.

## Avoid when

It is a Windows-only app (use WinUI 3) or you want web code.

## Caveats

Controls do not look native by default. Charts, the rich text editor and the advanced tree table are in the paid plans.

## Alternatives

- [WinUI 3](https://design.oryks.org/items/winui.md): You are making a Windows app that should look like part of Windows.
- [Flutter](https://design.oryks.org/items/flutter.md): You want one custom-designed app on phones and desktops.
- [Slint](https://design.oryks.org/items/slint.md): You write Rust or C++ and want a small native app.

## Jobs it is a candidate for

- [Build a desktop app](https://design.oryks.org/jobs/desktop-app.md)

---
From The Design Shelf (https://design.oryks.org/#item=avalonia). Full catalog: https://design.oryks.org/catalog.json
