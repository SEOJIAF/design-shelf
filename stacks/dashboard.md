# Dashboard stack

> A data-heavy app dashboard with charts, KPIs and tables. One pick per role. Drop what your project does not need or already has.

This site is a catalog to pick tools from, not a style to copy. Take the look of your work from the brief, the project and the tool you pick, never from this site.

1. **Base components: [shadcn/ui](https://design.oryks.org/items/shadcn-ui.md).** Tables, tabs, selects and sheets with good keyboard support. free; MIT; established. Install: `npx shadcn@latest init`. Skill text: https://raw.githubusercontent.com/shadcn-ui/ui/main/skills/shadcn/SKILL.md
2. **Charts: [Apache ECharts](https://design.oryks.org/items/apache-echarts.md).** Handles large datasets in Canvas or SVG. free; Apache-2.0 (echarts-gl: BSD-3-Clause); established. Install: `npm i echarts`.
3. **Styled charts: [Evil Charts](https://design.oryks.org/items/evil-charts.md).** Animated, shadcn-styled charts for smaller datasets. free; MIT; growing.
4. **KPI numbers: [NumberFlow](https://design.oryks.org/items/numberflow.md).** Animated counters and currency for live values. free; MIT; growing. Install: `npm i @number-flow/react`.
5. **Notifications: [Sonner](https://design.oryks.org/items/sonner.md).** Toasts for saves, errors and undo. free; MIT; established. Install: `npm i sonner`.
6. **Icons: [Lucide](https://design.oryks.org/items/lucide.md).** One consistent icon set across the app. free; ISC (Feather-derived icons MIT); established. Install: `npm i lucide-react`.

## Watch out

- **shadcn/ui:** Component code is copied into your repo; underlying primitives (Radix UI / Base UI) are separate dependencies.
- **Apache ECharts:** 3D globes and bar3D need the separate echarts-gl package (2,714 stars), which is not under active development.
- **Evil Charts:** Appears in both DhI2acER___ and DhK22nRMFRY; only chart-focused library in either list that is completely free with no paid tier.
- **NumberFlow:** Needs modern CSS (linear(), mod()/round(), @property). Set explicit locales for SSR and use tabular-nums. Verified active by Scout research on 22 Dec 2026.
- **Sonner:** Client-only: mount a single <Toaster /> at the root. React Strict Mode's double effects can duplicate toasts. Pass theme explicitly. Verified active by Scout research on 22 Dec 2026.
- **Lucide:** Keep the Feather license notice in your bundle. Trademarks still apply to brand logos. Verified active by Scout research on 22 Dec 2026.

---
Same stack for people: https://design.oryks.org/?stack=dashboard. Checked 2027-01-02. Other stacks: [Landing page](https://design.oryks.org/stacks/landing-page.md), [3D hero](https://design.oryks.org/stacks/3d-hero.md), [Design system](https://design.oryks.org/stacks/design-system.md), [AI app UI](https://design.oryks.org/stacks/ai-app-ui.md), [Agent design review](https://design.oryks.org/stacks/agent-design-review.md).
