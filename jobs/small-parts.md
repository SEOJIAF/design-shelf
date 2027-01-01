# Add icons, toasts or another small part

For requests like: "icon set", "toast notifications", "cn helper".

Listed by fit, not popularity. Compare each "Pick when" with this case and take the closest one that passes your stack, price, license and needs. "Default" is the pick when nothing else is closer.

## 1. Lucide

- **Pick when:** Icons: the default, matches shadcn/ui
- **What it does:** Consistent set of 2,204+ SVG stroke icons; the shadcn/ui default.
- **Skip when:** You need filled or multi-weight icons (use Phosphor).
- **Facts:** Icon library; React, Vue, Svelte, JavaScript; free; ISC (Feather-derived icons MIT); established
- **Install:** `npm i lucide-react`
- **Card:** https://design.oryks.org/items/lucide.md

## 2. Phosphor Icons

- **Pick when:** Icons in several weights
- **What it does:** Clean, flexible icon family for React; used by dqnamo Lab components.
- **Skip when:** Your stack already uses Lucide via shadcn/ui.
- **Facts:** Icon library; React (also web, Vue); free; MIT; established
- **Install:** `npm i @phosphor-icons/react`
- **Card:** https://design.oryks.org/items/phosphor-icons.md

## 3. Sonner

- **Pick when:** Toasts in React
- **What it does:** Opinionated React toast component with smooth stacking and retargetable transitions.
- **Skip when:** You are not using React.
- **Facts:** UI library; React; free; MIT; established
- **Install:** `npm i sonner`
- **Card:** https://design.oryks.org/items/sonner.md

## 4. ask-sonner (from Emil Kowalski Skills)

- **Pick when:** Sonner is installed and misbehaves
- **What it does:** Installs, styles and troubleshoots Sonner toasts.
- **Facts:** Agent skill; free; MIT; established; about 1,800 tokens to load
- **Install:** `npx skills@latest add emilkowalski/skills --skill ask-sonner`
- **Card:** https://design.oryks.org/items/emil-kowalski-skills-incl-apple-design.md (covers the whole pack)

## 5. Floating UI

- **Pick when:** Position a tooltip, popover or menu
- **What it does:** Low-level positioning engine (Popper's successor) for tooltips, popovers, dropdowns and menus.
- **Skip when:** You already use a component library that positions popups for you.
- **Facts:** Utility; JavaScript, React, Vue; free; MIT; established
- **Install:** `npm i @floating-ui/react`
- **Card:** https://design.oryks.org/items/floating-ui.md

## 6. AutoAnimate

- **Pick when:** Animate a list with one line
- **What it does:** One-line, zero-config enter, exit and reorder animations for DOM lists; respects prefers-reduced-motion.
- **Skip when:** You need control over each animation, or animate table rows.
- **Facts:** Motion library; JavaScript, React, Vue, Svelte; free; MIT; established
- **Install:** `npm i @formkit/auto-animate`
- **Card:** https://design.oryks.org/items/autoanimate.md

## 7. cnfast

- **Pick when:** A faster cn() helper
- **What it does:** Fast drop-in cn classname helper; used by dqnamo Lab.
- **Skip when:** The standard clsx plus tailwind-merge already works for you.
- **Facts:** Utility; JavaScript; free; MIT; early
- **Install:** `npm i cnfast`
- **Card:** https://design.oryks.org/items/cnfast.md

## 8. Spectral.js

- **Pick when:** Mix colours like real paint
- **What it does:** Kubelka-Munk physics-based pigment/color mixing JavaScript library for realistic gradients and palettes.
- **Skip when:** Ordinary CSS gradients are good enough.
- **Facts:** Color library; JavaScript; free; MIT; early
- **Install:** `npm i spectral.js`
- **Card:** https://design.oryks.org/items/spectral-js.md

## 9. cmdk

- **Pick when:** A ⌘K command menu or searchable list in React
- **What it does:** Unstyled command menu for React, the kind that opens with ⌘K. It filters and sorts the items as you type, and also works as a searchable dropdown. The shadcn/ui Command component is built on it.
- **Skip when:** You want it ready-styled (use the shadcn/ui Command component) or you do not use React.
- **Facts:** UI library; React 18+; free; MIT; established
- **Install:** `npm i cmdk`
- **Card:** https://design.oryks.org/items/cmdk.md

## 10. Vaul

- **Pick when:** A swipeable drawer in React, if an unmaintained library is fine
- **What it does:** Unstyled drawer for React that follows your finger, snaps to set heights and closes with a swipe. Made by Emil Kowalski, who also made Sonner.
- **Skip when:** You are starting a new project that needs long-term support.
- **Facts:** UI library; React; free; MIT; early
- **Install:** `npm i vaul`
- **Card:** https://design.oryks.org/items/vaul.md

---
Read the card of your pick before you recommend it: it has the caveats. Checked 2027-01-01. All jobs: https://design.oryks.org/jobs.json
