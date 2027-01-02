# Show data in charts

Same page as https://design.oryks.org/jobs/charts.md

Best fit first: take the closest line that suits your stack, price and license. More on any of them: https://design.oryks.org/items/<name>.md, with the name in `code`.

1. **Apache ECharts** (`apache-echarts`): Default: any framework, large datasets, many chart types. free, permissive, established.
2. **Evil Charts** (`evil-charts`): React with shadcn/ui, smaller data, nice animation. free, permissive, growing.
3. **Bklit UI** (`bklit-ui`): You want to own the chart code in React, or need React Native. free, permissive, growing.
4. **Observable Plot** (`observable-plot`): Editorial or exploratory charts in few lines. free, permissive, growing.
5. **NumberFlow** (`numberflow`): It is only a changing number. free, permissive, growing.
6. **mapcn** (`mapcn`): The data belongs on a map: places, routes or regions. free, permissive, growing.

Wrong job? If you want nodes and arrows: [Make a diagram or node editor](https://design.oryks.org/jobs/diagrams.md).

## Details

For requests like: "add graphs", "dashboard charts", "visualise this dataset", "add a map".

### 1. Apache ECharts

- **Pick when:** Default: any framework, large datasets, many chart types
- **What it does:** Browser charting and data-visualization library on ZRender, rendering to Canvas or SVG (v6.1.0).
- **Skip when:** A few simple charts in React (Evil Charts or Observable Plot are lighter).
- **Facts:** Data viz library; JavaScript (Canvas, SVG); free; Apache-2.0 (echarts-gl: BSD-3-Clause); established
- **Install:** `npm i echarts`
- **Page:** https://design.oryks.org/items/apache-echarts.md

### 2. Evil Charts

- **Pick when:** React with shadcn/ui, smaller data, nice animation
- **What it does:** Animated React chart components built on Recharts, Apache ECharts, shadcn/ui, and Tailwind CSS.
- **Skip when:** You need huge datasets or non-React charts (use Apache ECharts directly).
- **Facts:** UI library; React, Tailwind CSS, shadcn/ui; free; MIT; growing
- **Page:** https://design.oryks.org/items/evil-charts.md

### 3. Bklit UI

- **Pick when:** You want to own the chart code in React, or need React Native
- **What it does:** Open-source library of 24 composable animated React chart components (plus 12 React Native/Expo beta charts) built on d3, Motion and Tailwind v4 via the shadcn registry, with an Agent Skill.
- **Skip when:** You need mature Android-native charts or heavy non-React BI canvas rendering.
- **Facts:** Data viz library; React (shadcn/ui, Tailwind v4, d3, Motion) + React Native/Expo; free; MIT; growing
- **Install:** `npx shadcn@latest add @bklit/area-chart`
- **Page:** https://design.oryks.org/items/bklit-ui.md

### 4. Observable Plot

- **Pick when:** Editorial or exploratory charts in few lines
- **What it does:** Concise grammar-of-graphics SVG charting library for editorial and exploratory charts.
- **Skip when:** You need large datasets or rich interactivity (use Apache ECharts).
- **Facts:** Data viz library; JavaScript (SVG); free; ISC; growing
- **Install:** `npm i @observablehq/plot`
- **Page:** https://design.oryks.org/items/observable-plot.md

### 5. NumberFlow

- **Pick when:** It is only a changing number
- **What it does:** Zero-dependency animated, rolling number and currency component built on Intl.NumberFormat, for React, Vue, Svelte and plain JS.
- **Skip when:** You must support older browsers without modern CSS.
- **Facts:** Motion library; React, Vue, Svelte, JavaScript; free; MIT; growing
- **Install:** `npm i @number-flow/react`
- **Page:** https://design.oryks.org/items/numberflow.md

### 6. mapcn

- **Pick when:** The data belongs on a map: places, routes or regions
- **What it does:** Map components for React with markers, popups, routes and controls, built on MapLibre and styled to match shadcn/ui. Also has a skill that teaches coding agents to use it (npx skills add AnmolSaini16/mapcn).
- **Skip when:** You do not use React and Tailwind, or you need Google Maps data such as Street View.
- **Facts:** UI library; React, Tailwind CSS, shadcn/ui; free; MIT; growing
- **Its agent skill:** https://raw.githubusercontent.com/AnmolSaini16/mapcn/main/skills/mapcn/SKILL.md (3 reference files on its page)
- **Install:** `npx shadcn@latest add @mapcn/map`
- **Page:** https://design.oryks.org/items/mapcn.md

---
Read the page of your pick before you recommend it: it has the caveats. Checked 2027-01-02. All jobs: https://design.oryks.org/jobs.json
