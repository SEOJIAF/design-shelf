# Make it accessible

"Text" is the skill itself, to read without installing. Best fit first: take the closest line that suits your stack, price and license. More on any of them: https://design.oryks.org/items/<name>.md, with the name in `code`.

1. **better-accessibility** (`better-accessibility`): Default: fix it against WCAG 2.2. free, permissive, growing, 2,600 tokens. [Text](https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/better-accessibility/SKILL.md)
2. **fixing-accessibility** (`fixing-accessibility`): A smaller skill for common HTML problems. free, permissive, growing, 1,200 tokens. [Text](https://raw.githubusercontent.com/ibelick/skills/main/skills/fixing-accessibility/SKILL.md)
3. **accessibility-engineering** (`accessibility-engineering`): You want a WCAG AA audit with tools such as axe. free, permissive, established, 2,000 tokens. [Text](https://raw.githubusercontent.com/addyosmani/agent-skills/main/skills/accessibility-engineering/SKILL.md)
4. **/impeccable audit** (`impeccable-audit`): You also want performance and responsive checks. free, permissive, established. [Text](https://raw.githubusercontent.com/pbakaus/impeccable/main/plugin/skills/impeccable/reference/audit.md)
5. **React Aria** (`react-aria`): The components themselves need replacing. free, permissive, established.
6. **web-design-guidelines** (`web-design-guidelines`): One broad set of web rules, with WCAG 2.2. free, permissive, growing, 9,700 tokens. [Text](https://raw.githubusercontent.com/ehmo/platform-design-skills/main/skills/web/SKILL.md)

## Details

For requests like: "WCAG", "keyboard navigation", "screen reader".

### 1. better-accessibility (from Jakub Krehel Skills)

- **Pick when:** Default: fix it against WCAG 2.2
- **What it does:** Fixes keyboard, focus, ARIA, names, forms, announcements, motion and zoom against WCAG 2.2.
- **Facts:** Agent skill; free; MIT; growing; about 2,600 tokens to load
- **Read without installing:** https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/better-accessibility/SKILL.md (7 reference files on its page)
- **Install:** `npx skills add jakubkrehel/skills --skill better-accessibility`
- **Page:** https://design.oryks.org/items/better-accessibility.md

### 2. fixing-accessibility (from ibelick Skills)

- **Pick when:** A smaller skill for common HTML problems
- **What it does:** Finds and fixes ARIA, keyboard, focus, contrast and form-error problems in HTML.
- **Facts:** Agent skill; free; MIT; growing; about 1,200 tokens to load
- **Read without installing:** https://raw.githubusercontent.com/ibelick/skills/main/skills/fixing-accessibility/SKILL.md
- **Install:** `npx skills add ibelick/skills --skill fixing-accessibility`
- **Page:** https://design.oryks.org/items/fixing-accessibility.md

### 3. accessibility-engineering (from Agent Skills)

- **Pick when:** You want a WCAG AA audit with tools such as axe
- **What it does:** Audits an interface against WCAG 2.2 AA and fixes what fails.
- **Facts:** Agent skill; free; MIT; established; about 2,000 tokens to load
- **Read without installing:** https://raw.githubusercontent.com/addyosmani/agent-skills/main/skills/accessibility-engineering/SKILL.md (3 reference files on its page)
- **Install:** `npx skills add addyosmani/agent-skills --skill accessibility-engineering`
- **Page:** https://design.oryks.org/items/accessibility-engineering.md

### 4. /impeccable audit

- **Pick when:** You also want performance and responsive checks
- **What it does:** Checks accessibility, performance and responsive behaviour. Has a native iOS/Android version.
- **Facts:** Agent skill; free; Apache-2.0; established
- **Read without installing:** https://raw.githubusercontent.com/pbakaus/impeccable/main/plugin/skills/impeccable/SKILL.md then https://raw.githubusercontent.com/pbakaus/impeccable/main/plugin/skills/impeccable/reference/audit.md (1 reference files on its page)
- **Install:** `npx impeccable install`, then `/impeccable audit`
- **Page:** https://design.oryks.org/items/impeccable-audit.md

### 5. React Aria

- **Pick when:** The components themselves need replacing
- **What it does:** Unstyled React components and hooks from Adobe, with very deep accessibility and internationalization support.
- **Skip when:** You want ready-made styling or the shortest API.
- **Facts:** UI library; React; free; Apache-2.0; established
- **Install:** `npm install react-aria-components`
- **Page:** https://design.oryks.org/items/react-aria.md

### 6. web-design-guidelines (from Platform Design Skills)

- **Pick when:** One broad set of web rules, with WCAG 2.2
- **What it does:** Web rules for accessibility (WCAG 2.2), responsive layout, forms and performance.
- **Facts:** Agent skill; free; MIT; growing; about 9,700 tokens to load
- **Read without installing:** https://raw.githubusercontent.com/ehmo/platform-design-skills/main/skills/web/SKILL.md (1 reference files on its page)
- **Install:** `npx skills add ehmo/platform-design-skills --skill web-design-guidelines`
- **Page:** https://design.oryks.org/items/web-design-guidelines.md

---
Read the page of your pick before you recommend it: it has the caveats. Checked 2027-01-01. All jobs: https://design.oryks.org/jobs.json
