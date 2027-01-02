# Turn a Figma design into code

Same page as https://design.oryks.org/jobs/figma.md

"Text" is the skill itself, to read without installing. Best fit first: take the closest line that suits your stack, price and license. More on any of them: https://design.oryks.org/items/<name>.md, with the name in `code`.

1. **Figma MCP Server Guide** (`figma-mcp-server-guide`): First step: lets the agent read Figma frames. free, license: unclear, growing.
2. **build-design** (`build-design`): Then: build it with your own tokens. Also works from an image. free, permissive, growing, 1,500 tokens. [Text](https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/build-design/SKILL.md)

## Details

For requests like: "implement this Figma file", "build this mockup", "design to code".

### 1. Figma MCP Server Guide

- **Pick when:** First step: lets the agent read Figma frames
- **What it does:** Official Figma guide for connecting Figma design-to-code via Model Context Protocol (MCP).
- **Skip when:** There is no Figma file for the project.
- **Facts:** MCP server; MCP server (Figma); free; None specified (official Figma docs/guide repo) (unclear); growing
- **Its agent skill:** https://raw.githubusercontent.com/figma/mcp-server-guide/main/skills/figma-design-to-code/SKILL.md
- **Page:** https://design.oryks.org/items/figma-mcp-server-guide.md

### 2. build-design (from Jakub Krehel Skills)

- **Pick when:** Then: build it with your own tokens. Also works from an image
- **What it does:** Builds UI from a Figma file or design image with the project's own tokens and components.
- **Facts:** Agent skill; free; MIT; growing; about 1,500 tokens to load
- **Needs:** the Figma MCP server for Figma links
- **Read without installing:** https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/build-design/SKILL.md (1 reference files on its page)
- **Install:** `npx skills add jakubkrehel/skills --skill build-design`
- **Page:** https://design.oryks.org/items/build-design.md

---
Read the page of your pick before you recommend it: it has the caveats. Checked 2027-01-02. All jobs: https://design.oryks.org/jobs.json
