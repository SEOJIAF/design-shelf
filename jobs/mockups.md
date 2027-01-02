# Make posters, mockups or store images

Same page as https://design.oryks.org/jobs/images.md

"Text" is the skill itself, to read without installing. Best fit first: take the closest line that suits your stack, price and license. More on any of them: https://design.oryks.org/items/<name>.md, with the name in `code`.

1. **device-frames** (`device-frames`): Screenshots or video inside a device frame. free, permissive, growing, 4,400 tokens. [Text](https://raw.githubusercontent.com/ibelick/skills/main/skills/device-frames/SKILL.md)
2. **photographing-software** (`photographing-software`): Your app as if photographed on a real screen. free, permissive, growing, 4,400 tokens. [Text](https://raw.githubusercontent.com/ibelick/skills/main/skills/photographing-software/SKILL.md)
3. **charles-store-screenshots** (`charles-store-screenshots`): A full App Store or Google Play set. free, permissive, early, 3,700 tokens. [Text](https://raw.githubusercontent.com/LemonFace0309/charles-skills/main/skills/design/charles-store-screenshots/SKILL.md)
4. **charles-create-posters** (`charles-create-posters`): A one-idea brand poster. free, permissive, early, 3,500 tokens. [Text](https://raw.githubusercontent.com/LemonFace0309/charles-skills/main/skills/drops/charles-create-posters/SKILL.md)
5. **charles-create-graphics** (`charles-create-graphics`): A poster in a named style, or a stamp. free, permissive, early, 11,800 tokens. [Text](https://raw.githubusercontent.com/LemonFace0309/charles-skills/main/skills/design/charles-create-graphics/SKILL.md)
6. **canvas-design** (`canvas-design`): A simple PNG or PDF poster. free, permissive, established, 3,000 tokens. [Text](https://raw.githubusercontent.com/anthropics/skills/main/skills/canvas-design/SKILL.md)
7. **algorithmic-art** (`algorithmic-art`): Generative p5.js art. free, permissive, established, 4,900 tokens. [Text](https://raw.githubusercontent.com/anthropics/skills/main/skills/algorithmic-art/SKILL.md)
8. **charles-cinematic-grade** (`charles-cinematic-grade`): A photo should look like a film still. free, permissive, early, 1,900 tokens. [Text](https://raw.githubusercontent.com/LemonFace0309/charles-skills/main/skills/drops/charles-cinematic-grade/SKILL.md)
9. **MapToPoster** (`maptoposter`): A map poster from real data. free, permissive, growing.

## Details

For requests like: "App Store screenshots", "poster", "put my app on a phone".

### 1. device-frames (from ibelick Skills)

- **Pick when:** Screenshots or video inside a device frame
- **What it does:** Puts screenshots, video or live UI inside phone, tablet, laptop, watch or browser frames.
- **Facts:** Agent skill; free; MIT; growing; about 4,400 tokens to load
- **Read without installing:** https://raw.githubusercontent.com/ibelick/skills/main/skills/device-frames/SKILL.md
- **Install:** `npx skills add ibelick/skills --skill device-frames`
- **Page:** https://design.oryks.org/items/device-frames.md

### 2. photographing-software (from ibelick Skills)

- **Pick when:** Your app as if photographed on a real screen
- **What it does:** Makes photo-like images of software on a real-looking screen, with depth of field and room light.
- **Facts:** Agent skill; free; MIT; growing; about 4,400 tokens to load
- **Needs:** a browser
- **Read without installing:** https://raw.githubusercontent.com/ibelick/skills/main/skills/photographing-software/SKILL.md
- **Install:** `npx skills add ibelick/skills --skill photographing-software`
- **Page:** https://design.oryks.org/items/photographing-software.md

### 3. charles-store-screenshots (from Charles Skills)

- **Pick when:** A full App Store or Google Play set
- **What it does:** Designs and renders App Store and Google Play screenshot sets at exact sizes.
- **Facts:** Agent skill; free; MIT; early; about 3,700 tokens to load
- **Needs:** Python 3 with Playwright and Chrome; paid API keys for generated art
- **Read without installing:** https://raw.githubusercontent.com/LemonFace0309/charles-skills/main/skills/design/charles-store-screenshots/SKILL.md (2 reference files on its page)
- **Install:** `npx skills add LemonFace0309/charles-skills --skill charles-store-screenshots`
- **Page:** https://design.oryks.org/items/charles-store-screenshots.md

### 4. charles-create-posters (from Charles Skills)

- **Pick when:** A one-idea brand poster
- **What it does:** Makes one-idea brand posters and social graphics with almost no type.
- **Facts:** Agent skill; free; MIT; early; about 3,500 tokens to load
- **Needs:** Node 18+, Chrome and ffmpeg
- **Read without installing:** https://raw.githubusercontent.com/LemonFace0309/charles-skills/main/skills/drops/charles-create-posters/SKILL.md (4 reference files on its page)
- **Install:** `npx skills add LemonFace0309/charles-skills --skill charles-create-posters`
- **Page:** https://design.oryks.org/items/charles-create-posters.md

### 5. charles-create-graphics (from Charles Skills)

- **Pick when:** A poster in a named style, or a stamp
- **What it does:** Makes posters and stamps in a named look, such as botanical, Japanese Swiss, X-ray or brutalist.
- **Facts:** Agent skill; free; MIT; early; about 11,800 tokens to load
- **Needs:** Chrome
- **Read without installing:** https://raw.githubusercontent.com/LemonFace0309/charles-skills/main/skills/design/charles-create-graphics/SKILL.md (59 reference files on its page)
- **Install:** `npx skills add LemonFace0309/charles-skills --skill charles-create-graphics`
- **Page:** https://design.oryks.org/items/charles-create-graphics.md

### 6. canvas-design (from Anthropic Skills)

- **Pick when:** A simple PNG or PDF poster
- **What it does:** Makes posters and static art as PNG or PDF.
- **Facts:** Agent skill; free; Apache-2.0 (per README); established; about 3,000 tokens to load
- **Read without installing:** https://raw.githubusercontent.com/anthropics/skills/main/skills/canvas-design/SKILL.md
- **Install:** `npx skills add anthropics/skills --skill canvas-design`
- **Page:** https://design.oryks.org/items/canvas-design.md

### 7. algorithmic-art (from Anthropic Skills)

- **Pick when:** Generative p5.js art
- **What it does:** Makes generative p5.js art with seeds and live parameters.
- **Facts:** Agent skill; free; Apache-2.0 (per README); established; about 4,900 tokens to load
- **Read without installing:** https://raw.githubusercontent.com/anthropics/skills/main/skills/algorithmic-art/SKILL.md
- **Install:** `npx skills add anthropics/skills --skill algorithmic-art`
- **Page:** https://design.oryks.org/items/algorithmic-art.md

### 8. charles-cinematic-grade (from Charles Skills)

- **Pick when:** A photo should look like a film still
- **What it does:** Gives a photo a film look: prism, grain, halation, exposure and blue shadows.
- **Facts:** Agent skill; free; MIT; early; about 1,900 tokens to load
- **Needs:** Python 3
- **Read without installing:** https://raw.githubusercontent.com/LemonFace0309/charles-skills/main/skills/drops/charles-cinematic-grade/SKILL.md
- **Install:** `npx skills add LemonFace0309/charles-skills --skill charles-cinematic-grade`
- **Page:** https://design.oryks.org/items/charles-cinematic-grade.md

### 9. MapToPoster

- **Pick when:** A map poster from real data
- **What it does:** Python generator that turns real-world geographic map data into minimalist poster artwork.
- **Skip when:** You need an interactive web map.
- **Facts:** Tool; Python CLI; free; MIT; growing
- **Page:** https://design.oryks.org/items/maptoposter.md

---
Read the page of your pick before you recommend it: it has the caveats. Checked 2027-01-02. All jobs: https://design.oryks.org/jobs.json
