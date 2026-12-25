# Fix janky or excessive motion

For requests like: "animation stutters", "the app feels slow", "too much animation".

Listed by fit, not popularity. Compare each "Pick when" with this case and take the closest one that passes your stack, price, license and needs. "Default" is the pick when nothing else is closer.

## 1. animation-performance (from Emil Kowalski Skills)

- **Pick when:** Default: it drops frames
- **What it does:** Finds why a web animation drops frames and moves it to cheap properties off the main thread.
- **Facts:** Agent skill; free; MIT; established; about 3,500 tokens to load
- **Install:** `npx skills@latest add emilkowalski/skills --skill animation-performance`
- **Card:** https://design.oryks.org/items/emil-kowalski-skills-incl-apple-design.md (covers the whole pack)

## 2. interrupt-ui (from Emil Kowalski Skills)

- **Pick when:** It jumps, restarts or blocks clicks
- **What it does:** Interrupts every animation halfway, finds the ones that jump, restart or block clicks, and fixes them.
- **Facts:** Agent skill; free; MIT; established; about 1,300 tokens to load
- **Install:** `npx skills@latest add emilkowalski/skills --skill interrupt-ui`
- **Card:** https://design.oryks.org/items/emil-kowalski-skills-incl-apple-design.md (covers the whole pack)

## 3. remove-animations (from Emil Kowalski Skills)

- **Pick when:** There is too much of it
- **What it does:** Takes out motion an interface does not need. Only subtracts, never adds or retunes.
- **Facts:** Agent skill; free; MIT; established; about 2,900 tokens to load
- **Install:** `npx skills@latest add emilkowalski/skills --skill remove-animations`
- **Card:** https://design.oryks.org/items/emil-kowalski-skills-incl-apple-design.md (covers the whole pack)

## 4. fix-layout-shift (from Emil Kowalski Skills)

- **Pick when:** Content jumps while loading
- **What it does:** Records every layout shift on every page over a slow connection, fixes the cause and saves before/after video.
- **Facts:** Agent skill; free; MIT; established; about 3,600 tokens to load
- **Needs:** Playwright, ffmpeg and the app running
- **Install:** `npx skills@latest add emilkowalski/skills --skill fix-layout-shift`
- **Card:** https://design.oryks.org/items/emil-kowalski-skills-incl-apple-design.md (covers the whole pack)

## 5. fixing-motion-performance (from ibelick Skills)

- **Pick when:** You want a smaller skill for CSS and JS jank
- **What it does:** Finds and fixes layout thrashing, scroll-linked motion and blur that make animations stutter.
- **Facts:** Agent skill; free; MIT; growing; about 1,400 tokens to load
- **Install:** `npx skills add ibelick/skills --skill fixing-motion-performance`
- **Card:** https://design.oryks.org/items/ibelick-skills.md (covers the whole pack)

## 6. review-animations (from Emil Kowalski Skills)

- **Pick when:** Review motion code in a change
- **What it does:** Strict review of motion code in a change, against a high bar.
- **Facts:** Agent skill; free; MIT; established; about 2,100 tokens to load
- **Install:** `npx skills@latest add emilkowalski/skills --skill review-animations`
- **Card:** https://design.oryks.org/items/emil-kowalski-skills-incl-apple-design.md (covers the whole pack)

## 7. improve-animations (from Emil Kowalski Skills)

- **Pick when:** Audit a whole codebase and plan the fixes
- **What it does:** Audits all motion in a codebase and writes fix plans for other agents. Does not edit code.
- **Facts:** Agent skill; free; MIT; established; about 2,200 tokens to load
- **Install:** `npx skills@latest add emilkowalski/skills --skill improve-animations`
- **Card:** https://design.oryks.org/items/emil-kowalski-skills-incl-apple-design.md (covers the whole pack)

---
Read the card of your pick before you recommend it: it has the caveats. Checked 2026-12-25. All jobs: https://design.oryks.org/jobs.json
