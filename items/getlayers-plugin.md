# GetLayers MCP & Plugin

> Official Claude Code plugin and remote HTTP MCP server connecting agents to GetLayers assets, tools, Figma matches, and Studio generators.

- **Type:** MCP server
- **Framework:** Remote HTTP MCP (Claude Code, Cursor, Codex)
- **Maturity:** early (new or small; pin versions and expect change)
- **Pricing:** freemium: freemium — free plugin repo; remote MCP requires Full Stack Lifetime ($249)
- **License:** None (no clear license: ask before shipping anything from it)
- **GitHub stars:** 4 (as of 2026-12-24)
- **Website:** https://www.getlayers.ai/mcp
- **Repository:** https://github.com/textura-agency/getlayers-plugin
- **Added:** 2026-12-23 · **Source:** Instagram reel (reel DhLe7ZJpwJT)

## Install

```sh
/plugin marketplace add textura-agency/getlayers-plugin
```

## Use when

You own GetLayers Full Stack and want your agent to pull its assets directly.

## Avoid when

You do not have a paid GetLayers plan.

## Caveats

Manifest and SKILL.md shell only (no local source). Needs OAuth login on a paid plan (401 when signed out).

## Alternatives

- [Figma MCP Server Guide](https://design.oryks.org/items/figma-mcp-server-guide.md): Your agent should read Figma frames and turn them into code.
- [Playwright MCP](https://design.oryks.org/items/playwright-mcp.md): Your agent needs to open, click through and screenshot a real browser to verify UI.

## Jobs it is a candidate for

- [Start from a template, section or prompt](https://design.oryks.org/jobs/templates.md)

---
From The Design Shelf (https://design.oryks.org/#item=getlayers-plugin). Full catalog: https://design.oryks.org/catalog.json
