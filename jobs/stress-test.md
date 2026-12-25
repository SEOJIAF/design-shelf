# Test states and edge cases

For requests like: "long names break it", "empty and error states", "show every state".

Listed by fit, not popularity. Compare each "Pick when" with this case and take the closest one that passes your stack, price, license and needs. "Default" is the pick when nothing else is closer.

## 1. break-ui (from Emil Kowalski Skills)

- **Pick when:** Default: worst-case data, with fixes
- **What it does:** Feeds a component worst-case data such as long names, zero items and huge numbers, adds a demo/worst-case toggle and reports what broke with fixes.
- **Facts:** Agent skill; free; MIT; established; about 3,700 tokens to load
- **Install:** `npx skills@latest add emilkowalski/skills --skill break-ui`
- **Card:** https://design.oryks.org/items/emil-kowalski-skills-incl-apple-design.md (covers the whole pack)

## 2. state-machine (from Jakub Krehel Skills)

- **Pick when:** See and design every state of one component
- **What it does:** Shows every state of one component on a throwaway page with mock data and a switcher.
- **Facts:** Agent skill; free; MIT; growing; about 1,300 tokens to load
- **Install:** `npx skills add jakubkrehel/skills --skill state-machine`
- **Card:** https://design.oryks.org/items/jakubkrehel-skills.md (covers the whole pack)

## 3. break (from Jakub Krehel Skills)

- **Pick when:** Every scenario of one component on one page
- **What it does:** Renders one component in every scenario that can reach it and stress-tests it.
- **Facts:** Agent skill; free; MIT; growing; about 1,300 tokens to load
- **Install:** `npx skills add jakubkrehel/skills --skill break`
- **Card:** https://design.oryks.org/items/jakubkrehel-skills.md (covers the whole pack)

## 4. /impeccable harden

- **Pick when:** Errors, translation and edge cases across the app
- **What it does:** Handles errors, translation and edge cases.
- **Facts:** Agent skill; free; Apache-2.0; established
- **Install:** `npx impeccable install`, then `/impeccable harden`
- **Card:** https://design.oryks.org/items/impeccable.md

## 5. /impeccable onboard

- **Pick when:** First run and empty states
- **What it does:** Designs first-run flows and empty states.
- **Facts:** Agent skill; free; Apache-2.0; established
- **Install:** `npx impeccable install`, then `/impeccable onboard`
- **Card:** https://design.oryks.org/items/impeccable.md

---
Read the card of your pick before you recommend it: it has the caveats. Checked 2026-12-25. All jobs: https://design.oryks.org/jobs.json
