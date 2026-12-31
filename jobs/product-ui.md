# Design a dashboard or app screen

For requests like: "design an admin panel", "build a SaaS settings page", "KPI dashboard", "add streaks and badges", "project timeline".

Wrong job? If you only need the charts: [Show data in charts](https://design.oryks.org/jobs/charts.md). If it exists and confuses people: [Review a design or flow](https://design.oryks.org/jobs/ux-review.md).

Listed by fit, not popularity. Compare each "Pick when" with this case and take the closest one that passes your stack, price, license and needs. "Default" is the pick when nothing else is closer.

## 1. Interface Design

- **Pick when:** Default skill: hierarchy and tokens that stay consistent
- **What it does:** Designs product UI such as dashboards, admin panels, SaaS tools and settings from the user and their task up. Saves its tokens and decisions in .interface-design/system.md so later sessions stay consistent.
- **Skip when:** It is a landing page, marketing site or campaign.
- **Facts:** Agent skill; free; MIT; growing; about 7,400 tokens to load
- **Install:** `npx skills add https://github.com/dammyjay93/interface-design --skill interface-design`
- **Card:** https://design.oryks.org/items/interface-design.md

## 2. shadcn/ui

- **Pick when:** The components to build it with in React
- **What it does:** Flagship copy-paste React/Tailwind CSS component library & CLI registry used by many ecosystems (Evil Charts, Liquid Glass, AffectUI, etc.).
- **Skip when:** You cannot use Tailwind, or want a versioned npm dependency instead of copied code.
- **Facts:** UI library; React, Tailwind CSS; free; MIT; established
- **Install:** `npx shadcn@latest init`
- **Card:** https://design.oryks.org/items/shadcn-ui.md

## 3. Mantine

- **Pick when:** One styled kit for a whole admin panel
- **What it does:** Full styled React library with 120+ components and 70 hooks, for apps and dashboards.
- **Skip when:** You want Tailwind-first, copy-paste components or are on an older React.
- **Facts:** UI library; React 19; free; MIT; established
- **Install:** `npm install @mantine/core @mantine/hooks`
- **Card:** https://design.oryks.org/items/mantine.md

## 4. TanStack Table

- **Pick when:** The screen is mostly a data table with custom markup
- **What it does:** Headless engine for tables and data grids: sorting, filtering, grouping, pinning and pagination.
- **Skip when:** You want a finished, styled grid out of the box.
- **Facts:** UI library; React, Vue, Solid, Svelte and more; free; MIT; established
- **Install:** `npm install @tanstack/react-table`
- **Card:** https://design.oryks.org/items/tanstack-table.md

## 5. BoardUI

- **Pick when:** It is a data-rich or agent dashboard and an early library is fine
- **What it does:** React design system for agentic interfaces and data-rich dashboards, including a working AI chat app example.
- **Skip when:** You only need a handful of marketing components.
- **Facts:** UI library; React; freemium; MIT (free core); Commercial license (Pro) (open-core); early
- **Card:** https://design.oryks.org/items/boardui.md

## 6. charles-design-principles (from Charles Skills)

- **Pick when:** You want one screen designed or critiqued on principles
- **What it does:** Builds or critiques a screen, component or design system on principles: few alignment lines, one style, every state mapped.
- **Facts:** Agent skill; free; MIT; early; about 2,100 tokens to load
- **Install:** `npx skills add LemonFace0309/charles-skills --skill charles-design-principles`
- **Card:** https://design.oryks.org/items/charles-skills-charles-design-laws.md (covers the whole pack)

## 7. frontend-ui-engineering (from Agent Skills)

- **Pick when:** Engineering quality matters more than visual design
- **What it does:** Builds accessible, responsive production UI with proper state handling.
- **Facts:** Agent skill; free; MIT; established; about 3,200 tokens to load
- **Install:** `npx skills add addyosmani/agent-skills --skill frontend-ui-engineering`
- **Card:** https://design.oryks.org/items/addyosmani-agent-skills.md (covers the whole pack)

## 8. android-design-guidelines (from Platform Design Skills)

- **Pick when:** An Android app that follows Material Design 3
- **What it does:** Material Design 3 for Android: components, navigation and dynamic color in Compose or XML.
- **Facts:** Agent skill; free; MIT; growing; about 9,700 tokens to load
- **Install:** `npx skills add ehmo/platform-design-skills --skill android-design-guidelines`
- **Card:** https://design.oryks.org/items/platform-design-skills.md (covers the whole pack)

## 9. Trophy UI

- **Pick when:** The screen shows streaks, badges or a leaderboard
- **What it does:** Streaks, badges, milestones, points and leaderboards as React components. You copy the code into your app with the shadcn command.
- **Skip when:** You want the tracking logic included for free, or your product has no reason to reward daily use.
- **Facts:** UI library; React 18+, Tailwind CSS v4, shadcn/ui; free; MIT; early
- **Install:** `npx shadcn@latest add https://ui.trophy.so/streak-badge`
- **Card:** https://design.oryks.org/items/trophy-ui.md

## 10. Kibo UI

- **Pick when:** You need a Gantt chart, roadmap or kanban board on shadcn/ui
- **What it does:** Bigger components that shadcn/ui leaves out: Gantt charts, roadmaps, kanban boards, calendars, a text editor, a color picker and file drop zones.
- **Skip when:** You need a library that is actively maintained, or you do not use shadcn/ui.
- **Facts:** UI library; React 18+, Tailwind CSS, shadcn/ui; free; MIT; early
- **Install:** `npx kibo-ui add gantt`
- **Card:** https://design.oryks.org/items/kibo-ui.md

---
Read the card of your pick before you recommend it: it has the caveats. Checked 2027-01-01. All jobs: https://design.oryks.org/jobs.json
