# Try versions and edit by hand

For requests like: "show me three options", "let me click and edit", "compare designs".

Listed by fit, not popularity. Compare each "Pick when" with this case and take the closest one that passes your stack, price, license and needs. "Default" is the pick when nothing else is closer.

## 1. prototype (from Emil Kowalski Skills)

- **Pick when:** Default: different versions behind a live picker
- **What it does:** Builds several different versions of one UI piece behind a live picker so you can choose.
- **Facts:** Agent skill; free; MIT; established; about 2,000 tokens to load
- **Install:** `npx skills@latest add emilkowalski/skills --skill prototype`
- **Card:** https://design.oryks.org/items/emil-kowalski-skills-incl-apple-design.md (covers the whole pack)

## 2. variant (from Jakub Krehel Skills)

- **Pick when:** Variants of a component you already have
- **What it does:** Builds several variants of a component you are working on and helps you pick.
- **Facts:** Agent skill; free; MIT; growing; about 1,400 tokens to load
- **Install:** `npx skills add jakubkrehel/skills --skill variant`
- **Card:** https://design.oryks.org/items/jakubkrehel-skills.md (covers the whole pack)

## 3. /impeccable live

- **Pick when:** Pick elements in the browser and change them
- **What it does:** Lets you pick elements in the browser and change them there.
- **Facts:** Agent skill; free; Apache-2.0; established
- **Needs:** a browser
- **Install:** `npx impeccable install`, then `/impeccable live`
- **Card:** https://design.oryks.org/items/impeccable.md

## 4. uberdesigner studio

- **Pick when:** A full visual editor, for Vite + React or plain HTML
- **What it does:** Installs a visual editor for your site on localhost. Click a part, see its prompt and tokens, change it live, and have Claude edit only that part, with history and restore.
- **Skip when:** Your site uses Next.js, Astro, Nuxt, SvelteKit, Remix or webpack: they are not supported yet.
- **Facts:** Agent skill; free; AGPL-3.0 (conditions); early; about 9,600 tokens to load
- **Needs:** Claude Code and Node.js
- **Install:** `git clone https://github.com/bogdan239/uberdesigner-studio ~/.claude/skills/uberdesigner-studio`
- **Card:** https://design.oryks.org/items/uberdesigner-studio.md

## 5. component-canvas (from ibelick Skills)

- **Pick when:** See all your components side by side
- **What it does:** Shows existing components and their variants on one pan-and-zoom canvas.
- **Facts:** Agent skill; free; MIT; growing; about 2,200 tokens to load
- **Install:** `npx skills add ibelick/skills --skill component-canvas`
- **Card:** https://design.oryks.org/items/ibelick-skills.md (covers the whole pack)

---
Read the card of your pick before you recommend it: it has the caveats. Checked 2026-12-25. All jobs: https://design.oryks.org/jobs.json
