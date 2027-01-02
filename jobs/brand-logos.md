# Add or make a logo

Same page as https://design.oryks.org/jobs/logos.md

"Text" is the skill itself, to read without installing. Best fit first: take the closest line that suits your stack, price and license. More on any of them: https://design.oryks.org/items/<name>.md, with the name in `code`.

1. **svgl** (`svgl`): Default for existing companies: real color logos as SVG. free, permissive, growing.
2. **Simple Icons** (`simple-icons`): Existing companies, all in one plain color. free, permissive, established.
3. **Logo.dev** (`logo-dev`): Existing companies you do not know in advance, by web address. freemium, license: proprietary, growing.
4. **taste-brand-mark** (`taste-brand-mark`): A new one-color mark and favicon, drawn as SVG in code. free, permissive, established, 900 tokens. [Text](https://raw.githubusercontent.com/Leonxlnx/taste-skill/main/skills/taste-skill/subskills/brand-mark/SKILL.md)
5. **IP as Logo** (`ip-as-logo`): A new mascot or app icon, as an image. free, permissive, growing, 5,400 tokens. [Text](https://raw.githubusercontent.com/s1dashu/ip-as-logo-skill/main/SKILL.md)
6. **Recraft** (`recraft`): A new logo generated as a vector file, and you can pay. freemium, license: proprietary, established.

Wrong job? If you need interface icons, not logos: [Add icons, toasts or another small part](https://design.oryks.org/jobs/small-parts.md). If you need a poster or store image: [Make posters, mockups or store images](https://design.oryks.org/jobs/images.md).

## Details

For requests like: "logos of our customers", "“works with” logo row", "make a logo for my app".

### 1. svgl

- **Pick when:** Default for existing companies: real color logos as SVG
- **What it does:** More than 680 company and product logos as clean color SVG files, many with light, dark and wordmark versions. Copy one, call the free API or add it with the shadcn command.
- **Skip when:** You need thousands of brands in one plain color (use Simple Icons) or a logo for any web address (use Logo.dev).
- **Facts:** Asset library; SVG, React, Vue, Svelte; API; free; MIT (code; each logo belongs to its company); growing
- **Page:** https://design.oryks.org/items/svgl.md

### 2. Simple Icons

- **Pick when:** Existing companies, all in one plain color
- **What it does:** Thousands of brand logos as single-color SVG icons, each with its official brand color. Use the npm package or load one icon by name from the CDN.
- **Skip when:** You need the original colors or a wordmark (use svgl).
- **Facts:** Icon library; SVG, JavaScript, any framework; free; CC0-1.0 (some logos have their own license); established
- **Install:** `npm i simple-icons`
- **Page:** https://design.oryks.org/items/simple-icons.md

### 3. Logo.dev

- **Pick when:** Existing companies you do not know in advance, by web address
- **What it does:** Gives you the logo of almost any company from its web address. Put the domain in an image URL and the current logo appears, useful for customer lists and CRM screens.
- **Skip when:** You show a fixed set of logos (save the files from svgl).
- **Facts:** Tool; Any framework (image URL or API); freemium; Proprietary API (logos belong to their companies) (proprietary); growing
- **Page:** https://design.oryks.org/items/logo-dev.md

### 4. taste-brand-mark (from Taste Skill)

- **Pick when:** A new one-color mark and favicon, drawn as SVG in code
- **What it does:** Draws a one-color logo, wordmark and favicon as SVG for a site that has no identity yet. Comes inside the main Taste skill.
- **Facts:** Agent skill; free; MIT; established; about 900 tokens to load
- **Needs:** Node 22+ for its check
- **Read without installing:** https://raw.githubusercontent.com/Leonxlnx/taste-skill/main/skills/taste-skill/SKILL.md then https://raw.githubusercontent.com/Leonxlnx/taste-skill/main/skills/taste-skill/subskills/brand-mark/SKILL.md (1 reference files on its page)
- **Install:** `npx skills add Leonxlnx/taste-skill --skill design-taste-frontend`
- **Page:** https://design.oryks.org/items/taste-brand-mark.md

### 5. IP as Logo

- **Pick when:** A new mascot or app icon, as an image
- **What it does:** Creates original square logos in two styles: a simple friendly mascot, or a softly lit app icon. It asks about the product, proposes subjects, then makes the images.
- **Skip when:** You need a wordmark, a flat vector mark or an existing company’s logo.
- **Facts:** Agent skill; free; MIT; growing; about 5,400 tokens to load
- **Needs:** An image model such as GPT Image 2 or Nano Banana
- **Read without installing:** https://raw.githubusercontent.com/s1dashu/ip-as-logo-skill/main/SKILL.md
- **Install:** `npx skills@latest add s1dashu/ip-as-logo-skill`
- **Page:** https://design.oryks.org/items/ip-as-logo.md

### 6. Recraft

- **Pick when:** A new logo generated as a vector file, and you can pay
- **What it does:** AI image generator that also makes real vector files, so a logo or icon can be edited and scaled as SVG.
- **Skip when:** You need free commercial use, or a mark drawn by hand in code.
- **Facts:** Tool; Web app; API; freemium; Proprietary (you own images made on a paid plan) (proprietary); established
- **Page:** https://design.oryks.org/items/recraft.md

---
Read the page of your pick before you recommend it: it has the caveats. Checked 2027-01-02. All jobs: https://design.oryks.org/jobs.json
