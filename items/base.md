# Base UI

Same page as https://design.oryks.org/items/base-ui.md

> Unstyled WAI-ARIA React UI primitives from the creators of Radix, Floating UI and MUI.

- **Type:** UI library
- **Framework:** React
- **Maturity:** growing (actively developed with real adoption; check the changelog)
- **Pricing:** free: free — open-source MIT
- **License:** MIT (MIT, Apache, ISC, BSD, CC0 or Unlicense: fine for commercial use with the notice kept)
- **GitHub stars:** 11,700 (as of 2027-01-01)
- **Website:** https://base-ui.com
- **Repository:** https://github.com/mui/base-ui
- **Added:** 2026-12-22 · **Source:** Scout research

## Install

```sh
npm i @base-ui/react
```

## Use when

You need unstyled, accessible primitives you style yourself.

## Avoid when

You want ready-styled components (use shadcn/ui on top).

## Caveats

Install @base-ui/react, not the deprecated @mui/base. States are exposed as data-* attributes. Closed popups unmount unless keepMounted is set. Verified active by Scout research on 22 Dec 2026.

## Alternatives

- [shadcn/ui](https://design.oryks.org/items/shadcn-ui.md): You need accessible, editable base components you own in your repo.
- [Floating UI](https://design.oryks.org/items/floating-ui.md): You are building your own tooltips, popovers or menus and need positioning.

## Jobs it is a candidate for

- [Build your own design system](https://design.oryks.org/jobs/design-system.md)

## In stacks

- Design system (design-system): Primitives

---
From The Design Shelf (https://design.oryks.org/#item=base-ui). Full catalog: https://design.oryks.org/catalog.json
