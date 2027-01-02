# Draw a technical illustration

Same page as https://design.oryks.org/jobs/technical-art.md

"Text" is the skill itself, to read without installing. Best fit first: take the closest line that suits your stack, price and license. More on any of them: https://design.oryks.org/items/<name>.md, with the name in `code`.

1. **Anatomy** (`anatomy`): It explains how something works and reacts to the reader. free, permissive, growing, 8,400 tokens. Style risk: Strong look: isometric 3D machine drawings. Feedback from a user: “i dont like this 3d yellow look”. [Text](https://raw.githubusercontent.com/wheresryan22/anatomy/main/SKILL.md)
2. **Dimensional Drawing** (`dimensional-drawing`): It is a measured black-and-white sheet. free, permissive, early, 1,500+ tokens. [Text](https://raw.githubusercontent.com/enesozturk/dimensional-drawing/main/skills/dimensional-drawing/SKILL.md)
3. **Hairline** (`hairline`): You want a ready line figure that reacts to the pointer. free, permissive, growing.
4. **Stack Diagram** (`stack-diagram`): A plain system diagram is enough. free, permissive, growing.
5. **MapToPoster** (`maptoposter`): It is a map poster. free, permissive, growing.
6. **Two.js** (`two-js`): You draw flat shapes in code, as SVG, canvas or WebGL. free, permissive, established.

## Details

For requests like: "isometric illustration", "exploded view", "spec sheet of this component".

### 1. Anatomy

- **Pick when:** It explains how something works and reacts to the reader
- **What it does:** Builds interactive isometric SVG figures that explain an idea as a real physical machine, such as a test rig, dial gauge or rocket engine, with shading, live readouts and calm motion. Can add WebGL fire, water or light.
- **Skip when:** You need a flat spec sheet, a quick boxes-and-arrows diagram, or UI components.
- **Style risk:** Strong look: isometric 3D machine drawings. Feedback from a user: “i dont like this 3d yellow look”. Show one small sample first and name the colors you want. Its own default is grayscale with one white or black accent.
- **Facts:** Agent skill; free; MIT; growing; about 8,400 tokens to load
- **Needs:** Node 20.10+; Chrome or Chromium for the checks
- **Read without installing:** https://raw.githubusercontent.com/wheresryan22/anatomy/main/SKILL.md (10 reference files on its page)
- **Install:** `npx skills add wheresryan22/anatomy`
- **Page:** https://design.oryks.org/items/anatomy.md

### 2. Dimensional Drawing

- **Pick when:** It is a measured black-and-white sheet
- **What it does:** Draws a UI component or a physical product as an Apple-style black-and-white spec sheet: several views, exploded layers and measurements as named variables, in one HTML file. A second skill turns the sheet into a film of about 10 seconds.
- **Skip when:** You need colour, real copy in the drawing, or a figure people can interact with.
- **Facts:** Agent skill; free; MIT; early; 1,500 to 2,200 tokens to load, depending on the skill you pick
- **Read without installing:** https://raw.githubusercontent.com/enesozturk/dimensional-drawing/main/skills/dimensional-drawing/SKILL.md
- **Install:** `npx skills add enesozturk/dimensional-drawing`
- **Page:** https://design.oryks.org/items/dimensional-drawing.md

### 3. Hairline

- **Pick when:** You want a ready line figure that reacts to the pointer
- **What it does:** 33 ready-made isometric line figures that react to the pointer. They are SVG with no dependencies, for plain JavaScript or React.
- **Skip when:** You need UI components, general animation or a figure outside the set, unless an agent draws one with its skill.
- **Facts:** Asset library; JavaScript, React; free; MIT; growing
- **Its agent skill:** https://raw.githubusercontent.com/lucasmarkes/hairline/main/skills/hairline-adopt/SKILL.md
- **Install:** `npm i @lucasmarkes/hairline`
- **Page:** https://design.oryks.org/items/hairline.md

### 4. Stack Diagram

- **Pick when:** A plain system diagram is enough
- **What it does:** Turns a one-sentence architecture description into a clean stack diagram using official tech logos fetched at build time.
- **Skip when:** You need an editable, interactive diagram in your own app (use XYFlow).
- **Facts:** Tool; Web tool; free; MIT (code/docs); SIL OFL 1.1 (fonts); growing
- **Its agent skill:** https://raw.githubusercontent.com/caru-ini/stack-diagram/main/skills/stack-diagram/SKILL.md (2 reference files on its page)
- **Page:** https://design.oryks.org/items/stack-diagram.md

### 5. MapToPoster

- **Pick when:** It is a map poster
- **What it does:** Python generator that turns real-world geographic map data into minimalist poster artwork.
- **Skip when:** You need an interactive web map.
- **Facts:** Tool; Python CLI; free; MIT; growing
- **Page:** https://design.oryks.org/items/maptoposter.md

### 6. Two.js

- **Pick when:** You draw flat shapes in code, as SVG, canvas or WebGL
- **What it does:** One API for 2D shapes and animation that can draw to SVG, canvas or WebGL.
- **Skip when:** People need to drag and edit the shapes (use Konva), or you need 3D.
- **Facts:** Creative coding; JavaScript (any framework); free; MIT; established
- **Its agent skill:** https://raw.githubusercontent.com/jonobr1/two.js/dev/skills/two-js/SKILL.md
- **Install:** `npm i two.js`
- **Page:** https://design.oryks.org/items/two-js.md

---
Read the page of your pick before you recommend it: it has the caveats. Checked 2027-01-02. All jobs: https://design.oryks.org/jobs.json
