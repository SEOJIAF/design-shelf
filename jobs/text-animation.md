# Animate text or numbers

Same page as https://design.oryks.org/jobs/text-numbers.md

Best fit first: take the closest line that suits your stack, price and license. More on any of them: https://design.oryks.org/items/<name>.md, with the name in `code`.

1. **NumberFlow** (`numberflow`): Numbers, prices and counters. free, permissive, growing.
2. **spring-text-engine** (`spring-text-engine`): Letters, words or lines revealed with springs, in React. free, permissive, early.
3. **Tegaki** (`tegaki`): Handwriting that draws itself. free, permissive, growing.
4. **Motion-Primitives** (`motion-primitives`): You already use its other primitives. price not listed, license: unclear, growing.
5. **dqnamo Lab (formerly Kitchen)** (`dqnamo-lab`): Scramble text. free, license: unclear, early.
6. **Ola** (`ola`): Any number should glide to its new value and you draw it yourself. free, permissive, established.
7. **Fancy Components** (`fancy-components`): Playful text effects for a portfolio or campaign. free, permissive, growing.

## Details

For requests like: "count up", "text reveal on scroll", "handwriting effect".

### 1. NumberFlow

- **Pick when:** Numbers, prices and counters
- **What it does:** Zero-dependency animated, rolling number and currency component built on Intl.NumberFormat, for React, Vue, Svelte and plain JS.
- **Skip when:** You must support older browsers without modern CSS.
- **Facts:** Motion library; React, Vue, Svelte, JavaScript; free; MIT; growing
- **Install:** `npm i @number-flow/react`
- **Page:** https://design.oryks.org/items/numberflow.md

### 2. spring-text-engine

- **Pick when:** Letters, words or lines revealed with springs, in React
- **What it does:** Scroll-aware React component splitting text and inline SVGs into letter/word/line slots driven by @react-spring/web springs.
- **Skip when:** You are not on React, or already use GSAP SplitText or Motion for text.
- **Facts:** Motion library; React >=17, TypeScript, @react-spring/web; free; MIT (declared in package.json/npm; no root LICENSE file); early
- **Install:** `npm install spring-text-engine @react-spring/web`
- **Page:** https://design.oryks.org/items/spring-text-engine.md

### 3. Tegaki

- **Pick when:** Handwriting that draws itself
- **What it does:** TypeScript handwriting / stroke-animation motion library.
- **Skip when:** You need general UI transitions.
- **Facts:** Motion library; TypeScript; free; MIT; growing
- **Page:** https://design.oryks.org/items/tegaki.md

### 4. Motion-Primitives

- **Pick when:** You already use its other primitives
- **What it does:** Preferred UI & motion primitives library for React/Next.js/Tailwind/shadcn projects (from team memory).
- **Skip when:** You are not using React.
- **Facts:** Motion library; React, Next.js, Tailwind CSS, shadcn/ui; price not listed; no license given (unclear); growing
- **Page:** https://design.oryks.org/items/motion-primitives.md

### 5. dqnamo Lab (formerly Kitchen)

- **Pick when:** Scramble text
- **What it does:** Copy-paste React UI lab with 17 experiments. The reel highlights Scramble Text, Receipt Printer, Cassette Audio Player, Hold to Confirm, Magnetic Drop Zone and Dynamic Button, all with reduced-motion support.
- **Skip when:** You need a maintained component library.
- **Facts:** UI library; React; free; No LICENSE file; package.json says ISC with "private": true (unclear); early
- **Page:** https://design.oryks.org/items/dqnamo-lab.md

### 6. Ola

- **Pick when:** Any number should glide to its new value and you draw it yourself
- **What it does:** A tiny library that moves numbers smoothly to a new value: set the target and read the value on every frame.
- **Skip when:** You want a finished counter (use NumberFlow), or springs, gestures and timelines.
- **Facts:** Motion library; JavaScript (any framework); free; MIT; established
- **Install:** `npm i ola`
- **Page:** https://design.oryks.org/items/ola.md

### 7. Fancy Components

- **Pick when:** Playful text effects for a portfolio or campaign
- **What it does:** Playful animated React components: falling objects with real physics, image trails, text effects and marquees that follow a curve.
- **Skip when:** You need everyday components such as forms and menus, or a calm business app.
- **Facts:** UI library; React, TypeScript, Tailwind CSS, Motion; free; MIT; growing
- **Install:** `npx shadcn@latest add @fancy/<component-name>`
- **Page:** https://design.oryks.org/items/fancy-components.md

---
Read the page of your pick before you recommend it: it has the caveats. Checked 2027-01-01. All jobs: https://design.oryks.org/jobs.json
