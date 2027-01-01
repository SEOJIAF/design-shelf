# WinUI 3

Same page as https://design.oryks.org/items/winui.md

> Microsoft’s recommended native interface for new Windows apps, with Fluent Design controls, dark mode and accessibility built in.

- **Type:** UI library
- **Framework:** C# or C++, XAML (Windows)
- **Maturity:** established (widely used and stable; safe default)
- **Pricing:** free: free — open-source MIT
- **License:** MIT (MIT, Apache, ISC, BSD, CC0 or Unlicense: fine for commercial use with the notice kept)
- **GitHub stars:** 8,760 (as of 2027-01-01)
- **Website:** https://learn.microsoft.com/en-us/windows/apps/winui/winui3/
- **Repository:** https://github.com/microsoft/microsoft-ui-xaml
- **Added:** 2027-01-01 · **Source:** Scout research

## Install

```sh
winget install --id Microsoft.WinAppCli --exact --source winget
winapp new
```

## Use when

You are making a Windows app that should look like part of Windows.

## Avoid when

You also need macOS or Linux (use Avalonia).

## Caveats

Windows 10 (1809) and later only. Setup needs the .NET SDK, and the command line tool is a public preview.

## Alternatives

- [Avalonia](https://design.oryks.org/items/avalonia.md): Your team knows .NET and the app must run on more than Windows.
- [WinUI skills](https://design.oryks.org/items/winui-skills.md): An agent is designing or building a WinUI 3 app.
- [SwiftUI](https://design.oryks.org/items/swiftui.md): You are making a Mac app that should feel at home on the system.

## Jobs it is a candidate for

- [Build a desktop app](https://design.oryks.org/jobs/desktop-app.md)

---
From The Design Shelf (https://design.oryks.org/#item=winui). Full catalog: https://design.oryks.org/catalog.json
