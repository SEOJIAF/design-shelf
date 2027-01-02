# Design system stack

> Your own accessible component library and token set. One pick per role. Drop what your project does not need or already has.

This site is a catalog to pick tools from, not a style to copy. Take the look of your work from the brief, the project and the tool you pick, never from this site.

1. **Primitives: [Base UI](https://design.oryks.org/items/base-ui.md).** Unstyled, accessible behaviour you style yourself. free; MIT; growing. Install: `npm i @base-ui/react`.
2. **Positioning: [Floating UI](https://design.oryks.org/items/floating-ui.md).** Tooltips, popovers and menus that stay on screen. free; MIT; established. Install: `npm i @floating-ui/react`.
3. **Tokens: [Open Props](https://design.oryks.org/items/open-props.md).** Ready easings, scales and spacing as CSS variables. free; MIT; growing. Install: `npm i open-props`.
4. **Reference implementation: [shadcn/ui](https://design.oryks.org/items/shadcn-ui.md).** Patterns and a registry format to copy from. free; MIT; established. Install: `npx shadcn@latest init`. Skill text: https://raw.githubusercontent.com/shadcn-ui/ui/main/skills/shadcn/SKILL.md
5. **Icons: [Lucide](https://design.oryks.org/items/lucide.md).** A consistent, permissive icon set. free; ISC (Feather-derived icons MIT); established. Install: `npm i lucide-react`.
6. **Principles: [Laws of UX](https://design.oryks.org/items/laws-of-ux.md).** UX laws to justify component decisions. free; Reference site (proprietary); established.

## Watch out

- **Base UI:** Install @base-ui/react, not the deprecated @mui/base. States are exposed as data-* attributes. Closed popups unmount unless keepMounted is set. Verified active by Scout research on 22 Dec 2026.
- **Floating UI:** Keep the positioning wrapper separate from the animation wrapper. Use <FloatingPortal> inside transformed or filtered parents. Verified active by Scout research on 22 Dec 2026.
- **Open Props:** With Tailwind v4, map tokens into @theme and set an explicit @layer order. Don't mix its normalize blindly with Preflight. Verified active by Scout research on 22 Dec 2026.
- **shadcn/ui:** Component code is copied into your repo; underlying primitives (Radix UI / Base UI) are separate dependencies.
- **Lucide:** Keep the Feather license notice in your bundle. Trademarks still apply to brand logos. Verified active by Scout research on 22 Dec 2026.
- **Laws of UX:** Referenced source site credited by charles-skills README.

---
Same stack for people: https://design.oryks.org/?stack=design-system. Checked 2027-01-02. Other stacks: [Landing page](https://design.oryks.org/stacks/landing-page.md), [Dashboard](https://design.oryks.org/stacks/dashboard.md), [3D hero](https://design.oryks.org/stacks/3d-hero.md), [AI app UI](https://design.oryks.org/stacks/ai-app-ui.md), [Agent design review](https://design.oryks.org/stacks/agent-design-review.md).
