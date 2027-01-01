# Test states and edge cases

"Text" is the skill itself, to read without installing. Best fit first: take the closest line that suits your stack, price and license. More on any of them: https://design.oryks.org/items/<name>.md, with the name in `code`.

1. **break-ui** (`break-ui`): Default: worst-case data, with fixes. free, permissive, established, 3,700 tokens. [Text](https://raw.githubusercontent.com/emilkowalski/skills/main/skills/break-ui/SKILL.md)
2. **state-machine** (`state-machine`): See and design every state of one component. free, permissive, growing, 1,300 tokens. [Text](https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/state-machine/SKILL.md)
3. **break** (`break`): Every scenario of one component on one page. free, permissive, growing, 1,300 tokens. [Text](https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/break/SKILL.md)
4. **/impeccable harden** (`impeccable-harden`): Errors, translation and edge cases across the app. free, permissive, established. [Text](https://raw.githubusercontent.com/pbakaus/impeccable/main/plugin/skills/impeccable/reference/harden.md)
5. **/impeccable onboard** (`impeccable-onboard`): First run and empty states. free, permissive, established. [Text](https://raw.githubusercontent.com/pbakaus/impeccable/main/plugin/skills/impeccable/reference/onboard.md)

## Details

For requests like: "long names break it", "empty and error states", "show every state".

### 1. break-ui (from Emil Kowalski Skills)

- **Pick when:** Default: worst-case data, with fixes
- **What it does:** Feeds a component worst-case data such as long names, zero items and huge numbers, adds a demo/worst-case toggle and reports what broke with fixes.
- **Facts:** Agent skill; free; MIT; established; about 3,700 tokens to load
- **Read without installing:** https://raw.githubusercontent.com/emilkowalski/skills/main/skills/break-ui/SKILL.md (1 reference files on its page)
- **Install:** `npx skills@latest add emilkowalski/skills --skill break-ui`
- **Page:** https://design.oryks.org/items/break-ui.md

### 2. state-machine (from Jakub Krehel Skills)

- **Pick when:** See and design every state of one component
- **What it does:** Shows every state of one component on a throwaway page with mock data and a switcher.
- **Facts:** Agent skill; free; MIT; growing; about 1,300 tokens to load
- **Read without installing:** https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/state-machine/SKILL.md (1 reference files on its page)
- **Install:** `npx skills add jakubkrehel/skills --skill state-machine`
- **Page:** https://design.oryks.org/items/state-machine.md

### 3. break (from Jakub Krehel Skills)

- **Pick when:** Every scenario of one component on one page
- **What it does:** Renders one component in every scenario that can reach it and stress-tests it.
- **Facts:** Agent skill; free; MIT; growing; about 1,300 tokens to load
- **Read without installing:** https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/break/SKILL.md (1 reference files on its page)
- **Install:** `npx skills add jakubkrehel/skills --skill break`
- **Page:** https://design.oryks.org/items/break.md

### 4. /impeccable harden

- **Pick when:** Errors, translation and edge cases across the app
- **What it does:** Handles errors, translation and edge cases.
- **Facts:** Agent skill; free; Apache-2.0; established
- **Read without installing:** https://raw.githubusercontent.com/pbakaus/impeccable/main/plugin/skills/impeccable/SKILL.md then https://raw.githubusercontent.com/pbakaus/impeccable/main/plugin/skills/impeccable/reference/harden.md
- **Install:** `npx impeccable install`, then `/impeccable harden`
- **Page:** https://design.oryks.org/items/impeccable-harden.md

### 5. /impeccable onboard

- **Pick when:** First run and empty states
- **What it does:** Designs first-run flows and empty states.
- **Facts:** Agent skill; free; Apache-2.0; established
- **Read without installing:** https://raw.githubusercontent.com/pbakaus/impeccable/main/plugin/skills/impeccable/SKILL.md then https://raw.githubusercontent.com/pbakaus/impeccable/main/plugin/skills/impeccable/reference/onboard.md
- **Install:** `npx impeccable install`, then `/impeccable onboard`
- **Page:** https://design.oryks.org/items/impeccable-onboard.md

---
Read the page of your pick before you recommend it: it has the caveats. Checked 2027-01-01. All jobs: https://design.oryks.org/jobs.json
