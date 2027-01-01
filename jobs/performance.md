# Fix janky or excessive motion

Same page as https://design.oryks.org/jobs/fix-motion.md

"Text" is the skill itself, to read without installing. Best fit first: take the closest line that suits your stack, price and license. More on any of them: https://design.oryks.org/items/<name>.md, with the name in `code`.

1. **improve-animations performance** (`improve-animations-performance`): Default: it drops frames. free, permissive, established, 4,500 tokens. [Text](https://raw.githubusercontent.com/emilkowalski/skills/main/skills/improve-animations/PERFORMANCE.md)
2. **improve-animations interrupt** (`improve-animations-interrupt`): It jumps, restarts or blocks clicks. free, permissive, established, 2,250 tokens. [Text](https://raw.githubusercontent.com/emilkowalski/skills/main/skills/improve-animations/INTERRUPT.md)
3. **improve-animations remove** (`improve-animations-remove`): There is too much of it. free, permissive, established, 3,750 tokens. [Text](https://raw.githubusercontent.com/emilkowalski/skills/main/skills/improve-animations/REMOVE.md)
4. **fix-layout-shift** (`fix-layout-shift`): Content jumps while loading. free, permissive, established, 3,600 tokens. [Text](https://raw.githubusercontent.com/emilkowalski/skills/main/skills/fix-layout-shift/SKILL.md)
5. **fixing-motion-performance** (`fixing-motion-performance`): You want a smaller skill for CSS and JS jank. free, permissive, growing, 1,400 tokens. [Text](https://raw.githubusercontent.com/ibelick/skills/main/skills/fixing-motion-performance/SKILL.md)
6. **improve-animations review** (`improve-animations-review`): Review motion code in a change. free, permissive, established, 3,300 tokens. [Text](https://raw.githubusercontent.com/emilkowalski/skills/main/skills/improve-animations/REVIEW.md)
7. **improve-animations audit** (`improve-animations-audit`): Audit a whole codebase and plan the fixes. free, permissive, established, 3,100 tokens. [Text](https://raw.githubusercontent.com/emilkowalski/skills/main/skills/improve-animations/AUDIT.md)

## Details

For requests like: "animation stutters", "the app feels slow", "too much animation".

### 1. improve-animations performance (from Emil Kowalski Skills)

- **Pick when:** Default: it drops frames
- **What it does:** Finds why a web animation drops frames and moves it to cheap properties off the main thread.
- **Facts:** Agent skill; free; MIT; established; about 4,500 tokens to load
- **Read without installing:** https://raw.githubusercontent.com/emilkowalski/skills/main/skills/improve-animations/SKILL.md then https://raw.githubusercontent.com/emilkowalski/skills/main/skills/improve-animations/PERFORMANCE.md
- **Install:** `npx skills@latest add emilkowalski/skills --skill improve-animations`
- **Page:** https://design.oryks.org/items/improve-animations-performance.md

### 2. improve-animations interrupt (from Emil Kowalski Skills)

- **Pick when:** It jumps, restarts or blocks clicks
- **What it does:** Interrupts every animation halfway, finds the ones that jump, restart or block clicks, and fixes them.
- **Facts:** Agent skill; free; MIT; established; about 2,250 tokens to load
- **Read without installing:** https://raw.githubusercontent.com/emilkowalski/skills/main/skills/improve-animations/SKILL.md then https://raw.githubusercontent.com/emilkowalski/skills/main/skills/improve-animations/INTERRUPT.md
- **Install:** `npx skills@latest add emilkowalski/skills --skill improve-animations`
- **Page:** https://design.oryks.org/items/improve-animations-interrupt.md

### 3. improve-animations remove (from Emil Kowalski Skills)

- **Pick when:** There is too much of it
- **What it does:** Takes out motion an interface does not need. Only subtracts, never adds or retunes.
- **Facts:** Agent skill; free; MIT; established; about 3,750 tokens to load
- **Read without installing:** https://raw.githubusercontent.com/emilkowalski/skills/main/skills/improve-animations/SKILL.md then https://raw.githubusercontent.com/emilkowalski/skills/main/skills/improve-animations/REMOVE.md
- **Install:** `npx skills@latest add emilkowalski/skills --skill improve-animations`
- **Page:** https://design.oryks.org/items/improve-animations-remove.md

### 4. fix-layout-shift (from Emil Kowalski Skills)

- **Pick when:** Content jumps while loading
- **What it does:** Records every layout shift on every page over a slow connection, fixes the cause and saves before/after video.
- **Facts:** Agent skill; free; MIT; established; about 3,600 tokens to load
- **Needs:** Playwright, ffmpeg and the app running
- **Read without installing:** https://raw.githubusercontent.com/emilkowalski/skills/main/skills/fix-layout-shift/SKILL.md (1 reference files on its page)
- **Install:** `npx skills@latest add emilkowalski/skills --skill fix-layout-shift`
- **Page:** https://design.oryks.org/items/fix-layout-shift.md

### 5. fixing-motion-performance (from ibelick Skills)

- **Pick when:** You want a smaller skill for CSS and JS jank
- **What it does:** Finds and fixes layout thrashing, scroll-linked motion and blur that make animations stutter.
- **Facts:** Agent skill; free; MIT; growing; about 1,400 tokens to load
- **Read without installing:** https://raw.githubusercontent.com/ibelick/skills/main/skills/fixing-motion-performance/SKILL.md
- **Install:** `npx skills add ibelick/skills --skill fixing-motion-performance`
- **Page:** https://design.oryks.org/items/fixing-motion-performance.md

### 6. improve-animations review (from Emil Kowalski Skills)

- **Pick when:** Review motion code in a change
- **What it does:** Strict review of motion code in a change, against a high bar. Report only.
- **Facts:** Agent skill; free; MIT; established; about 3,300 tokens to load
- **Read without installing:** https://raw.githubusercontent.com/emilkowalski/skills/main/skills/improve-animations/SKILL.md then https://raw.githubusercontent.com/emilkowalski/skills/main/skills/improve-animations/REVIEW.md (1 reference files on its page)
- **Install:** `npx skills@latest add emilkowalski/skills --skill improve-animations`
- **Page:** https://design.oryks.org/items/improve-animations-review.md

### 7. improve-animations audit (from Emil Kowalski Skills)

- **Pick when:** Audit a whole codebase and plan the fixes
- **What it does:** Audits all motion in a codebase and writes fix plans for other agents. Does not edit code.
- **Facts:** Agent skill; free; MIT; established; about 3,100 tokens to load
- **Read without installing:** https://raw.githubusercontent.com/emilkowalski/skills/main/skills/improve-animations/SKILL.md then https://raw.githubusercontent.com/emilkowalski/skills/main/skills/improve-animations/AUDIT.md (3 reference files on its page)
- **Install:** `npx skills@latest add emilkowalski/skills --skill improve-animations`
- **Page:** https://design.oryks.org/items/improve-animations-audit.md

---
Read the page of your pick before you recommend it: it has the caveats. Checked 2027-01-01. All jobs: https://design.oryks.org/jobs.json
