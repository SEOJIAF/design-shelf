# See how real apps solve a screen or flow

"Text" is the skill itself, to read without installing. Best fit first: take the closest line that suits your stack, price and license. More on any of them: https://design.oryks.org/items/<name>.md, with the name in `code`.

1. **Mobbin** (`mobbin`): Default: real screens and full flows, mobile and web. freemium, license: proprietary, established.
2. **60fps** (`60fps`): The question is how an interaction animates. freemium, license: proprietary, established.
3. **ui-research** (`ui-research`): The agent should research it and return one recommendation. free, permissive, established, 2,300 tokens. [Text](https://raw.githubusercontent.com/emilkowalski/skills/main/skills/ui-research/SKILL.md)
4. **Open UI** (`open-ui`): You want SwiftUI snippets of micro-interactions to study. free, license: unclear, experimental.

Wrong job? If you want website looks: [Find inspiration](https://design.oryks.org/jobs/references.md).

## Details

For requests like: "how do the best apps do onboarding", "show me real checkout flows", "mobile UI patterns".

### 1. Mobbin

- **Pick when:** Default: real screens and full flows, mobile and web
- **What it does:** 600,000+ real-world mobile and web app screenshots, user flows, and UI patterns.
- **Skip when:** You need code or free unlimited access.
- **Facts:** Reference; Website (browse only); freemium; Proprietary (proprietary); established
- **Page:** https://design.oryks.org/items/mobbin.md

### 2. 60fps

- **Pick when:** The question is how an interaction animates
- **What it does:** Screen recordings of UI animations (2,202 shots across 507 apps, 100 app sites, 199 motion bentos, 169 snippets, 67 storyboards).
- **Skip when:** You need code to install.
- **Facts:** Reference; Website (browse only); freemium; Proprietary (proprietary); established
- **Page:** https://design.oryks.org/items/60fps.md

### 3. ui-research (from Emil Kowalski Skills)

- **Pick when:** The agent should research it and return one recommendation
- **What it does:** Studies how the best products solve a UI question and returns one recommendation with exact values.
- **Facts:** Agent skill; free; MIT; established; about 2,300 tokens to load
- **Needs:** web access
- **Read without installing:** https://raw.githubusercontent.com/emilkowalski/skills/main/skills/ui-research/SKILL.md
- **Install:** `npx skills@latest add emilkowalski/skills --skill ui-research`
- **Page:** https://design.oryks.org/items/ui-research.md

### 4. Open UI

- **Pick when:** You want SwiftUI snippets of micro-interactions to study
- **What it does:** AI-ready reference archive of 2,711 UI interaction recordings from 500+ apps (shots, motion, 169 SwiftUI snippets, 99 app sites, 67 storyboards) with MP4 clips and DESIGN.md guides (AI.md + guides/index.json).
- **Skip when:** Looking for React/Tailwind components, an npm package, or MIT/Apache assets safe to redistribute commercially.
- **Facts:** Reference; Agnostic (SwiftUI snippets); free; None (no LICENSE file; all rights reserved by default) (unclear); experimental
- **Install:** `git clone --depth 1 --filter=blob:none --sparse https://github.com/21ar/open-ui.git`
- **Page:** https://design.oryks.org/items/open-ui.md

---
Read the page of your pick before you recommend it: it has the caveats. Checked 2027-01-01. All jobs: https://design.oryks.org/jobs.json
