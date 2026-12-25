# Turn a Figma design into code

For requests like: "implement this Figma file", "build this mockup", "design to code".

Listed by fit, not popularity. Compare each "Pick when" with this case and take the closest one that passes your stack, price, license and needs. "Default" is the pick when nothing else is closer.

## 1. Figma MCP Server Guide

- **Pick when:** First step: lets the agent read Figma frames
- **What it does:** Official Figma guide for connecting Figma design-to-code via Model Context Protocol (MCP).
- **Skip when:** There is no Figma file for the project.
- **Facts:** MCP server; MCP server (Figma); free; None specified (official Figma docs/guide repo) (unclear); growing
- **Card:** https://design.oryks.org/items/figma-mcp-server-guide.md

## 2. build-design (from Jakub Krehel Skills)

- **Pick when:** Then: build it with your own tokens. Also works from an image
- **What it does:** Builds UI from a Figma file or design image with the project's own tokens and components.
- **Facts:** Agent skill; free; MIT; growing; about 1,500 tokens to load
- **Needs:** the Figma MCP server for Figma links
- **Install:** `npx skills add jakubkrehel/skills --skill build-design`
- **Card:** https://design.oryks.org/items/jakubkrehel-skills.md (covers the whole pack)

---
Read the card of your pick before you recommend it: it has the caveats. Checked 2026-12-25. All jobs: https://design.oryks.org/jobs.json
