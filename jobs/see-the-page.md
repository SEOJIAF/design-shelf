# Let the agent see and test the page

For requests like: "take a screenshot", "check it in the browser", "test my web app".

Listed by fit, not popularity. Compare each "Pick when" with this case and take the closest one that passes your stack, price, license and needs. "Default" is the pick when nothing else is closer.

## 1. Playwright MCP

- **Pick when:** Default: live browser control
- **What it does:** Official Microsoft MCP server giving AI coding agents Playwright browser automation and testing.
- **Skip when:** You only need static code generation with no browser checks.
- **Facts:** MCP server; MCP server (Node.js); free; Apache-2.0; established
- **Install:** `claude mcp add playwright npx @playwright/mcp@latest`
- **Card:** https://design.oryks.org/items/playwright-mcp.md

## 2. browser-testing-with-devtools (from Agent Skills)

- **Pick when:** You need console, network and performance data
- **What it does:** Inspects the live page through Chrome DevTools: DOM, console, network and performance.
- **Facts:** Agent skill; free; MIT; established; about 3,700 tokens to load
- **Needs:** the Chrome DevTools MCP server
- **Install:** `npx skills add addyosmani/agent-skills --skill browser-testing-with-devtools`
- **Card:** https://design.oryks.org/items/addyosmani-agent-skills.md (covers the whole pack)

## 3. webapp-testing (from Anthropic Skills)

- **Pick when:** You want Python Playwright scripts, no MCP server
- **What it does:** Tests a local web app with Playwright: clicks, screenshots and console logs.
- **Facts:** Agent skill; free; Apache-2.0 (per README); established; about 1,000 tokens to load
- **Needs:** Python and Playwright
- **Install:** `npx skills add anthropics/skills --skill webapp-testing`
- **Card:** https://design.oryks.org/items/anthropic-skills.md (covers the whole pack)

---
Read the card of your pick before you recommend it: it has the caveats. Checked 2026-12-25. All jobs: https://design.oryks.org/jobs.json
