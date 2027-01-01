# Choose a component library

For requests like: "which UI library", "buttons, forms and dialogs", "component kit for my app".

Wrong job? If you style everything yourself: [Build your own design system](https://design.oryks.org/jobs/design-system.md). If the point is the animation: [Use ready animated components](https://design.oryks.org/jobs/animated-components.md). If it is a chat or agent interface: [Build a chat, voice or agent interface](https://design.oryks.org/jobs/ai-chat.md).

Listed by fit, not popularity. Compare each "Pick when" with this case and take the closest one that passes your stack, price, license and needs. "Default" is the pick when nothing else is closer.

## 1. shadcn/ui

- **Pick when:** Default for React and Tailwind: editable code you own
- **What it does:** Flagship copy-paste React/Tailwind CSS component library & CLI registry used by many ecosystems (Evil Charts, Liquid Glass, AffectUI, etc.).
- **Skip when:** You cannot use Tailwind, or want a versioned npm dependency instead of copied code.
- **Facts:** UI library; React, Tailwind CSS; free; MIT; established
- **Install:** `npx shadcn@latest init`
- **Card:** https://design.oryks.org/items/shadcn-ui.md

## 2. Mantine

- **Pick when:** You want everything styled and included, without Tailwind
- **What it does:** Full styled React library with 120+ components and 70 hooks, for apps and dashboards.
- **Skip when:** You want Tailwind-first, copy-paste components or are on an older React.
- **Facts:** UI library; React 19; free; MIT; established
- **Install:** `npm install @mantine/core @mantine/hooks`
- **Card:** https://design.oryks.org/items/mantine.md

## 3. coss ui

- **Pick when:** You like the shadcn way but want Base UI underneath
- **What it does:** Copy-paste React components from the Cal.com team, built on Base UI and Tailwind CSS. Successor of Origin UI.
- **Skip when:** You need a long-stable API or do not use Tailwind CSS.
- **Facts:** UI library; React, Base UI, Tailwind CSS; free; MIT; growing
- **Install:** `npx shadcn@latest add @coss/ui`
- **Card:** https://design.oryks.org/items/coss-ui.md

## 4. HeroUI

- **Pick when:** You want it good-looking with little styling work
- **What it does:** Polished, styled React components (formerly NextUI), with a separate React Native library.
- **Skip when:** You are on Tailwind CSS 3 or React 18, or want unstyled primitives.
- **Facts:** UI library; React 19, Tailwind CSS 4; freemium; Apache-2.0; established
- **Install:** `npm install @heroui/react @heroui/styles`
- **Card:** https://design.oryks.org/items/heroui.md

## 5. MUI (Material UI)

- **Pick when:** The product suits Material Design or needs the most mature kit
- **What it does:** Mature React component library that implements Material Design.
- **Skip when:** You want a distinctive look or a Tailwind-first setup.
- **Facts:** UI library; React, Emotion; freemium; MIT (core); MUI X advanced is commercial (open-core); established
- **Install:** `npm install @mui/material @emotion/react @emotion/styled`
- **Card:** https://design.oryks.org/items/mui.md

## 6. daisyUI

- **Pick when:** Plain HTML or a framework other than React, with Tailwind
- **What it does:** Tailwind CSS plugin that adds component class names such as btn and card, for any framework.
- **Skip when:** You need interactive behaviour such as focus handling or keyboard menus built in.
- **Facts:** UI library; Any framework, Tailwind CSS; freemium; MIT; established
- **Install:** `npm install -D daisyui@latest`
- **Card:** https://design.oryks.org/items/daisyui.md

## 7. beUI Native

- **Pick when:** React Native
- **What it does:** Companion React Native animated component library from the creator of beUI (starc007).
- **Skip when:** You are building for the web.
- **Facts:** UI library; React Native; freemium; MIT; early
- **Card:** https://design.oryks.org/items/beui-native.md

## 8. Looseleaf

- **Pick when:** You only need a few small MIT components
- **What it does:** 123 lightweight TypeScript UI components (MIT) hosted on GitHub Pages.
- **Skip when:** You need a widely adopted, well-documented system.
- **Facts:** UI library; TypeScript; free; MIT; early
- **Card:** https://design.oryks.org/items/looseleaf.md

## 9. Kibo UI

- **Pick when:** You have shadcn/ui and need the larger pieces it leaves out
- **What it does:** Bigger components that shadcn/ui leaves out: Gantt charts, roadmaps, kanban boards, calendars, a text editor, a color picker and file drop zones.
- **Skip when:** You need a library that is actively maintained, or you do not use shadcn/ui.
- **Facts:** UI library; React 18+, Tailwind CSS, shadcn/ui; free; MIT; early
- **Install:** `npx kibo-ui add gantt`
- **Card:** https://design.oryks.org/items/kibo-ui.md

## 10. 21st.dev

- **Pick when:** You want to compare many community versions of one component
- **What it does:** Large marketplace of community React components, sections, themes and icons, searchable from the site or by your coding agent. It also saves examples you like, so the agent can follow your taste.
- **Skip when:** You want one consistent library with a single license.
- **Facts:** UI library; React, Tailwind CSS, shadcn/ui; MCP and CLI; freemium; Proprietary marketplace (each component belongs to its author; the MCP server is ISC) (proprietary); growing
- **Install:** `npx -y @21st-dev/cli@latest setup`
- **Card:** https://design.oryks.org/items/21st-dev.md

---
Read the card of your pick before you recommend it: it has the caveats. Checked 2027-01-01. All jobs: https://design.oryks.org/jobs.json
