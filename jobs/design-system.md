# Build your own design system

Best fit first: take the closest line that suits your stack, price and license. More on any of them: https://design.oryks.org/items/<name>.md, with the name in `code`.

1. **Base UI** (`base-ui`): Default for React: unstyled and accessible. free, permissive, growing.
2. **Radix Primitives** (`radix-primitives`): You want the most widely used React primitives. free, permissive, established.
3. **React Aria** (`react-aria`): Accessibility, touch and many languages matter most. free, permissive, established.
4. **Ariakit** (`ariakit`): Comboboxes and menus need fine control. freemium, permissive, growing.
5. **Reka UI** (`reka-ui`): Vue. free, permissive, established.
6. **Bits UI** (`bits-ui`): Svelte 5. free, permissive, established.
7. **Ark UI** (`ark-ui`): The same components in several frameworks, including Solid. freemium, permissive, established.
8. **Open Props** (`open-props`): You need ready tokens: easings, scales, gradients. free, permissive, growing.
9. **Floating UI** (`floating-ui`): You only need positioning for popovers and tooltips. free, permissive, established.

Wrong job? If you want it styled already: [Choose a component library](https://design.oryks.org/jobs/components.md).

## Details

For requests like: "unstyled accessible primitives", "headless components", "our own component library".

### 1. Base UI

- **Pick when:** Default for React: unstyled and accessible
- **What it does:** Unstyled WAI-ARIA React UI primitives from the creators of Radix, Floating UI and MUI.
- **Skip when:** You want ready-styled components (use shadcn/ui on top).
- **Facts:** UI library; React; free; MIT; growing
- **Install:** `npm i @base-ui/react`
- **Page:** https://design.oryks.org/items/base-ui.md

### 2. Radix Primitives

- **Pick when:** You want the most widely used React primitives
- **What it does:** Unstyled, accessible React primitives for dialogs, menus, popovers, tabs and more.
- **Skip when:** You want styled components, or already use Base UI.
- **Facts:** UI library; React; free; MIT; established
- **Install:** `npm install radix-ui`
- **Page:** https://design.oryks.org/items/radix-primitives.md

### 3. React Aria

- **Pick when:** Accessibility, touch and many languages matter most
- **What it does:** Unstyled React components and hooks from Adobe, with very deep accessibility and internationalization support.
- **Skip when:** You want ready-made styling or the shortest API.
- **Facts:** UI library; React; free; Apache-2.0; established
- **Install:** `npm install react-aria-components`
- **Page:** https://design.oryks.org/items/react-aria.md

### 4. Ariakit

- **Pick when:** Comboboxes and menus need fine control
- **What it does:** Low-level toolkit of accessible, unstyled React components, with many worked examples.
- **Skip when:** You need a 1.0-stable API or styled components.
- **Facts:** UI library; React; freemium; MIT; growing
- **Install:** `npm install @ariakit/react`
- **Page:** https://design.oryks.org/items/ariakit.md

### 5. Reka UI

- **Pick when:** Vue
- **What it does:** Unstyled, accessible primitives for Vue (formerly Radix Vue).
- **Skip when:** You do not use Vue, or want styled components.
- **Facts:** UI library; Vue 3; free; MIT; established
- **Install:** `npm install reka-ui`
- **Page:** https://design.oryks.org/items/reka-ui.md

### 6. Bits UI

- **Pick when:** Svelte 5
- **What it does:** Headless, accessible components for Svelte.
- **Skip when:** You do not use Svelte, or want styled components.
- **Facts:** UI library; Svelte 5; free; MIT; established
- **Install:** `npm install bits-ui`
- **Page:** https://design.oryks.org/items/bits-ui.md

### 7. Ark UI

- **Pick when:** The same components in several frameworks, including Solid
- **What it does:** Headless library of 45+ accessible components with the same API across four frameworks.
- **Skip when:** You want styled components or the largest React community.
- **Facts:** UI library; React, Vue, Solid, Svelte; freemium; MIT; established
- **Install:** `npm install @ark-ui/react`
- **Page:** https://design.oryks.org/items/ark-ui.md

### 8. Open Props

- **Pick when:** You need ready tokens: easings, scales, gradients
- **What it does:** Zero-dependency CSS custom-property design tokens: scales, easings, gradients and transitions.
- **Skip when:** You already have a complete design-token system.
- **Facts:** Utility; CSS; free; MIT; growing
- **Install:** `npm i open-props`
- **Page:** https://design.oryks.org/items/open-props.md

### 9. Floating UI

- **Pick when:** You only need positioning for popovers and tooltips
- **What it does:** Low-level positioning engine (Popper's successor) for tooltips, popovers, dropdowns and menus.
- **Skip when:** You already use a component library that positions popups for you.
- **Facts:** Utility; JavaScript, React, Vue; free; MIT; established
- **Install:** `npm i @floating-ui/react`
- **Page:** https://design.oryks.org/items/floating-ui.md

---
Read the page of your pick before you recommend it: it has the caveats. Checked 2027-01-02. All jobs: https://design.oryks.org/jobs.json
