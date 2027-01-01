# Add a rich text editor

Same page as https://design.oryks.org/jobs/rich-text-editor.md

Best fit first: take the closest line that suits your stack, price and license. More on any of them: https://design.oryks.org/items/<name>.md, with the name in `code`.

1. **Tiptap** (`tiptap`): Default: your own design, in any framework. freemium, license: open-core, established.
2. **BlockNote** (`blocknote`): Notion-style blocks in React, ready at once. freemium, license: conditions, growing.
3. **Plate** (`plate`): The project uses shadcn/ui. free, permissive, growing.
4. **Lexical** (`lexical`): Speed and full control, such as a chat box with mentions. free, permissive, established.
5. **Quill** (`quill`): A simple text field with a ready toolbar. free, permissive, established.

## Details

For requests like: "text editor with formatting", "Notion-like editor", "comment box with mentions".

### 1. Tiptap

- **Pick when:** Default: your own design, in any framework
- **What it does:** Headless rich text editor: you get the behavior and add your own buttons and styles. More than 100 extensions cover tables, mentions, images, Markdown and live collaboration.
- **Skip when:** You want a finished editor in minutes (use BlockNote or Plate).
- **Facts:** UI library; React, Vue, Svelte, JavaScript; freemium; MIT (editor core; the platform and its extensions are commercial) (open-core); established
- **Install:** `npm install @tiptap/react @tiptap/pm @tiptap/starter-kit`
- **Page:** https://design.oryks.org/items/tiptap.md

### 2. BlockNote

- **Pick when:** Notion-style blocks in React, ready at once
- **What it does:** Notion-style block editor for React that works as soon as you add it: slash menu, drag and drop blocks, formatting toolbar, comments and live collaboration.
- **Skip when:** You need a classic page-like document, full control of the markup, or a framework other than React.
- **Facts:** UI library; React 18 or 19; freemium; MPL-2.0 (core; the XL packages are GPL-3.0 or commercial) (conditions); growing
- **Install:** `npm i @blocknote/core @blocknote/react @blocknote/mantine @mantine/core @mantine/hooks @mantine/utils`
- **Page:** https://design.oryks.org/items/blocknote.md

### 3. Plate

- **Pick when:** The project uses shadcn/ui
- **What it does:** Rich text editor for React built from shadcn/ui parts. You copy the toolbar, menus and blocks into your project and edit them like your own components. Includes an AI editor template.
- **Skip when:** You do not use shadcn/ui, or you want a small editor.
- **Facts:** UI library; React 18+, Tailwind CSS, shadcn/ui; free; MIT; growing
- **Install:** `npx shadcn@latest add @plate/editor-ai`
- **Page:** https://design.oryks.org/items/plate.md

### 4. Lexical

- **Pick when:** Speed and full control, such as a chat box with mentions
- **What it does:** Small, fast text editor engine from Meta. It handles typing, selection, undo and accessibility, and you add features as plugins.
- **Skip when:** You want ready menus and blocks (use BlockNote or Plate).
- **Facts:** UI library; React, JavaScript; free; MIT; established
- **Install:** `npm i lexical @lexical/react`
- **Page:** https://design.oryks.org/items/lexical.md

### 5. Quill

- **Pick when:** A simple text field with a ready toolbar
- **What it does:** Classic editor with a toolbar included. Add one script and one stylesheet and you have bold, lists, links and images in any page.
- **Skip when:** You are building a document product, or need active development.
- **Facts:** UI library; JavaScript, any framework; free; BSD-3-Clause; established
- **Install:** `npm i quill`
- **Page:** https://design.oryks.org/items/quill.md

---
Read the page of your pick before you recommend it: it has the caveats. Checked 2027-01-01. All jobs: https://design.oryks.org/jobs.json
