# Make it work on every screen

Same page as https://design.oryks.org/jobs/responsive.md

"Text" is the skill itself, to read without installing. Best fit first: take the closest line that suits your stack, price and license. More on any of them: https://design.oryks.org/items/<name>.md, with the name in `code`.

1. **viewport-audit** (`viewport-audit`): Default: check every width and fix what breaks. free, permissive, growing, 3,100 tokens. [Text](https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/viewport-audit/SKILL.md)
2. **mobile-native** (`mobile-native`): It fits, but does not feel like an app. free, permissive, established, 4,200 tokens. [Text](https://raw.githubusercontent.com/emilkowalski/skills/main/skills/mobile-native/SKILL.md)
3. **/impeccable adapt** (`impeccable-adapt`): Redesign it for another kind of device. free, permissive, established. [Text](https://raw.githubusercontent.com/pbakaus/impeccable/main/plugin/skills/impeccable/reference/adapt.md)
4. **better-layout** (`better-layout`): The layout structure is the problem. free, permissive, growing, 2,200 tokens. [Text](https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/better-layout/SKILL.md)

## Details

For requests like: "broken on mobile", "tablet layout", "feel native on a phone".

### 1. viewport-audit (from Jakub Krehel Skills)

- **Pick when:** Default: check every width and fix what breaks
- **What it does:** Checks every width from phone to desktop, fixes what breaks and saves annotated before/after screenshots.
- **Facts:** Agent skill; free; MIT; growing; about 3,100 tokens to load
- **Needs:** a browser and the app running
- **Read without installing:** https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/viewport-audit/SKILL.md (5 reference files on its page)
- **Install:** `npx skills add jakubkrehel/skills --skill viewport-audit`
- **Page:** https://design.oryks.org/items/viewport-audit.md

### 2. mobile-native (from Emil Kowalski Skills)

- **Pick when:** It fits, but does not feel like an app
- **What it does:** Makes a web app feel native on a phone: sticky hover, tap flashes, 100vh, input zoom, notch and pull-to-refresh fixes.
- **Facts:** Agent skill; free; MIT; established; about 4,200 tokens to load
- **Read without installing:** https://raw.githubusercontent.com/emilkowalski/skills/main/skills/mobile-native/SKILL.md
- **Install:** `npx skills@latest add emilkowalski/skills --skill mobile-native`
- **Page:** https://design.oryks.org/items/mobile-native.md

### 3. /impeccable adapt

- **Pick when:** Redesign it for another kind of device
- **What it does:** Adapts a design to other devices and screen sizes.
- **Facts:** Agent skill; free; Apache-2.0; established
- **Read without installing:** https://raw.githubusercontent.com/pbakaus/impeccable/main/plugin/skills/impeccable/SKILL.md then https://raw.githubusercontent.com/pbakaus/impeccable/main/plugin/skills/impeccable/reference/adapt.md (1 reference files on its page)
- **Install:** `npx impeccable install`, then `/impeccable adapt`
- **Page:** https://design.oryks.org/items/impeccable-adapt.md

### 4. better-layout (from Jakub Krehel Skills)

- **Pick when:** The layout structure is the problem
- **What it does:** Fixes grouping, alignment, reading order, responsive structure and room for translated text.
- **Facts:** Agent skill; free; MIT; growing; about 2,200 tokens to load
- **Read without installing:** https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/better-layout/SKILL.md (3 reference files on its page)
- **Install:** `npx skills add jakubkrehel/skills --skill better-layout`
- **Page:** https://design.oryks.org/items/better-layout.md

---
Read the page of your pick before you recommend it: it has the caveats. Checked 2027-01-02. All jobs: https://design.oryks.org/jobs.json
