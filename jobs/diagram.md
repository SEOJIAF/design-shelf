# Make a diagram or node editor

Same page as https://design.oryks.org/jobs/diagrams.md

"Text" is the skill itself, to read without installing. Best fit first: take the closest line that suits your stack, price and license. More on any of them: https://design.oryks.org/items/<name>.md, with the name in `code`.

1. **XYFlow (React Flow)** (`xyflow`): People edit nodes and edges inside your app. freemium, permissive, established.
2. **Stack Diagram** (`stack-diagram`): You want a quick architecture diagram from one sentence. free, permissive, growing.
3. **Anatomy** (`anatomy`): It is an illustration that explains how something works. free, permissive, growing, 8,400 tokens. Style risk: Strong look: isometric 3D machine drawings. Feedback from a user: “i dont like this 3d yellow look”. [Text](https://raw.githubusercontent.com/wheresryan22/anatomy/main/SKILL.md)
4. **Konva** (`konva`): People draw, drag or resize shapes: a whiteboard or image editor. free, permissive, established.

Wrong job? If you want a crafted figure or spec sheet: [Draw a technical illustration](https://design.oryks.org/jobs/technical-art.md).

## Details

For requests like: "workflow builder", "architecture diagram", "flowchart in my app".

### 1. XYFlow (React Flow)

- **Pick when:** People edit nodes and edges inside your app
- **What it does:** The standard node-based UI library for diagrams and workflow canvases (React, Svelte, Vue).
- **Skip when:** You need a static diagram (Stack Diagram is quicker).
- **Facts:** UI library; React, Svelte; freemium; MIT (core); established
- **Install:** `npm i @xyflow/react`
- **Page:** https://design.oryks.org/items/xyflow.md

### 2. Stack Diagram

- **Pick when:** You want a quick architecture diagram from one sentence
- **What it does:** Turns a one-sentence architecture description into a clean stack diagram using official tech logos fetched at build time.
- **Skip when:** You need an editable, interactive diagram in your own app (use XYFlow).
- **Facts:** Tool; Web tool; free; MIT (code/docs); SIL OFL 1.1 (fonts); growing
- **Its agent skill:** https://raw.githubusercontent.com/caru-ini/stack-diagram/main/skills/stack-diagram/SKILL.md (2 reference files on its page)
- **Page:** https://design.oryks.org/items/stack-diagram.md

### 3. Anatomy

- **Pick when:** It is an illustration that explains how something works
- **What it does:** Builds interactive isometric SVG figures that explain an idea as a real physical machine, such as a test rig, dial gauge or rocket engine, with shading, live readouts and calm motion. Can add WebGL fire, water or light.
- **Skip when:** You need a flat spec sheet, a quick boxes-and-arrows diagram, or UI components.
- **Style risk:** Strong look: isometric 3D machine drawings. Feedback from a user: “i dont like this 3d yellow look”. Show one small sample first and name the colors you want. Its own default is grayscale with one white or black accent.
- **Facts:** Agent skill; free; MIT; growing; about 8,400 tokens to load
- **Needs:** Node 20.10+; Chrome or Chromium for the checks
- **Read without installing:** https://raw.githubusercontent.com/wheresryan22/anatomy/main/SKILL.md (10 reference files on its page)
- **Install:** `npx skills add wheresryan22/anatomy`
- **Page:** https://design.oryks.org/items/anatomy.md

### 4. Konva

- **Pick when:** People draw, drag or resize shapes: a whiteboard or image editor
- **What it does:** A 2D canvas framework with a scene graph, events, drag and drop, transforms and image export, for design editors and whiteboards.
- **Skip when:** You need a node editor (use React Flow), or plain HTML and SVG can do it.
- **Facts:** Creative coding; JavaScript / TypeScript (React through react-konva); free; MIT; established
- **Install:** `npm i konva`
- **Page:** https://design.oryks.org/items/konva.md

---
Read the page of your pick before you recommend it: it has the caveats. Checked 2027-01-02. All jobs: https://design.oryks.org/jobs.json
