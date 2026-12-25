# Make a diagram or node editor

For requests like: "workflow builder", "architecture diagram", "flowchart in my app".

Wrong job? If you want a crafted figure or spec sheet: [Draw a technical illustration](https://design.oryks.org/jobs/technical-art.md).

Listed by fit, not popularity. Compare each "Pick when" with this case and take the closest one that passes your stack, price, license and needs. "Default" is the pick when nothing else is closer.

## 1. XYFlow (React Flow)

- **Pick when:** People edit nodes and edges inside your app
- **What it does:** The standard node-based UI library for diagrams and workflow canvases (React, Svelte, Vue).
- **Skip when:** You need a static diagram (Stack Diagram is quicker).
- **Facts:** UI library; React, Svelte; freemium; MIT (core); established
- **Install:** `npm i @xyflow/react`
- **Card:** https://design.oryks.org/items/xyflow.md

## 2. Stack Diagram

- **Pick when:** You want a quick architecture diagram from one sentence
- **What it does:** Turns a one-sentence architecture description into a clean stack diagram using official tech logos fetched at build time.
- **Skip when:** You need an editable, interactive diagram in your own app (use XYFlow).
- **Facts:** Tool; Web tool; free; MIT (code/docs); SIL OFL 1.1 (fonts); growing
- **Card:** https://design.oryks.org/items/stack-diagram.md

## 3. Anatomy

- **Pick when:** It is an illustration that explains how something works
- **What it does:** Builds interactive isometric SVG figures that explain an idea as a real physical machine, such as a test rig, dial gauge or rocket engine, with shading, live readouts and calm motion. Can add WebGL fire, water or light.
- **Skip when:** You need a flat spec sheet, a quick boxes-and-arrows diagram, or UI components.
- **Facts:** Agent skill; free; MIT; growing; about 8,400 tokens to load
- **Needs:** Node 20.10+; Chrome or Chromium for the checks
- **Install:** `npx skills add wheresryan22/anatomy`
- **Card:** https://design.oryks.org/items/anatomy.md

---
Read the card of your pick before you recommend it: it has the caveats. Checked 2026-12-25. All jobs: https://design.oryks.org/jobs.json
