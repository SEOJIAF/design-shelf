# Try versions and edit by hand

"Text" is the skill itself, to read without installing. Best fit first: take the closest line that suits your stack, price and license. More on any of them: https://design.oryks.org/items/<name>.md, with the name in `code`.

1. **prototype** (`emil-prototype`): Default: different versions behind a live picker. free, permissive, established, 2,000 tokens. [Text](https://raw.githubusercontent.com/emilkowalski/skills/main/skills/prototype/SKILL.md)
2. **variant** (`variant`): Variants of a component you already have. free, permissive, growing, 1,400 tokens. [Text](https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/variant/SKILL.md)
3. **/impeccable live** (`impeccable-live`): Pick elements in the browser and change them. free, permissive, established. [Text](https://raw.githubusercontent.com/pbakaus/impeccable/main/plugin/skills/impeccable/reference/live.md)
4. **uberdesigner studio** (`uberdesigner-studio`): A full visual editor, for Vite + React or plain HTML. free, license: conditions, early, 9,600 tokens. [Text](https://raw.githubusercontent.com/Bogdan239/uberdesigner-studio/main/SKILL.md)
5. **component-canvas** (`component-canvas`): See all your components side by side. free, permissive, growing, 2,200 tokens. [Text](https://raw.githubusercontent.com/ibelick/skills/main/skills/component-canvas/SKILL.md)

## Details

For requests like: "show me three options", "let me click and edit", "compare designs".

### 1. prototype (from Emil Kowalski Skills)

- **Pick when:** Default: different versions behind a live picker
- **What it does:** Builds several different versions of one UI piece behind a live picker so you can choose.
- **Facts:** Agent skill; free; MIT; established; about 2,000 tokens to load
- **Read without installing:** https://raw.githubusercontent.com/emilkowalski/skills/main/skills/prototype/SKILL.md (1 reference files on its page)
- **Install:** `npx skills@latest add emilkowalski/skills --skill prototype`
- **Page:** https://design.oryks.org/items/emil-prototype.md

### 2. variant (from Jakub Krehel Skills)

- **Pick when:** Variants of a component you already have
- **What it does:** Builds several variants of a component you are working on and helps you pick.
- **Facts:** Agent skill; free; MIT; growing; about 1,400 tokens to load
- **Read without installing:** https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/variant/SKILL.md (1 reference files on its page)
- **Install:** `npx skills add jakubkrehel/skills --skill variant`
- **Page:** https://design.oryks.org/items/variant.md

### 3. /impeccable live

- **Pick when:** Pick elements in the browser and change them
- **What it does:** Lets you pick elements in the browser and change them there.
- **Facts:** Agent skill; free; Apache-2.0; established
- **Needs:** a browser
- **Read without installing:** https://raw.githubusercontent.com/pbakaus/impeccable/main/plugin/skills/impeccable/SKILL.md then https://raw.githubusercontent.com/pbakaus/impeccable/main/plugin/skills/impeccable/reference/live.md (2 reference files on its page)
- **Install:** `npx impeccable install`, then `/impeccable live`
- **Page:** https://design.oryks.org/items/impeccable-live.md

### 4. uberdesigner studio

- **Pick when:** A full visual editor, for Vite + React or plain HTML
- **What it does:** Installs a visual editor for your site on localhost. Click a part, see its prompt and tokens, change it live, and have Claude edit only that part, with history and restore.
- **Skip when:** Your site uses Next.js, Astro, Nuxt, SvelteKit, Remix or webpack: they are not supported yet.
- **Facts:** Agent skill; free; AGPL-3.0 (conditions); early; about 9,600 tokens to load
- **Needs:** Claude Code and Node.js
- **Read without installing:** https://raw.githubusercontent.com/Bogdan239/uberdesigner-studio/main/SKILL.md (1 reference files on its page)
- **Install:** `git clone https://github.com/bogdan239/uberdesigner-studio ~/.claude/skills/uberdesigner-studio`
- **Page:** https://design.oryks.org/items/uberdesigner-studio.md

### 5. component-canvas (from ibelick Skills)

- **Pick when:** See all your components side by side
- **What it does:** Shows existing components and their variants on one pan-and-zoom canvas.
- **Facts:** Agent skill; free; MIT; growing; about 2,200 tokens to load
- **Read without installing:** https://raw.githubusercontent.com/ibelick/skills/main/skills/component-canvas/SKILL.md
- **Install:** `npx skills add ibelick/skills --skill component-canvas`
- **Page:** https://design.oryks.org/items/component-canvas.md

---
Read the page of your pick before you recommend it: it has the caveats. Checked 2027-01-01. All jobs: https://design.oryks.org/jobs.json
