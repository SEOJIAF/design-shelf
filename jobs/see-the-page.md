# Let the agent see and test the page

"Text" is the skill itself, to read without installing. Best fit first: take the closest line that suits your stack, price and license. More on any of them: https://design.oryks.org/items/<name>.md, with the name in `code`.

1. **Playwright MCP** (`playwright-mcp`): Default: live browser control. free, permissive, established.
2. **browser-testing-with-devtools** (`browser-testing-with-devtools`): You need console, network and performance data. free, permissive, established, 3,700 tokens. [Text](https://raw.githubusercontent.com/addyosmani/agent-skills/main/skills/browser-testing-with-devtools/SKILL.md)
3. **webapp-testing** (`webapp-testing`): You want Python Playwright scripts, no MCP server. free, permissive, established, 1,000 tokens. [Text](https://raw.githubusercontent.com/anthropics/skills/main/skills/webapp-testing/SKILL.md)

## Details

For requests like: "take a screenshot", "check it in the browser", "test my web app".

### 1. Playwright MCP

- **Pick when:** Default: live browser control
- **What it does:** Official Microsoft MCP server giving AI coding agents Playwright browser automation and testing.
- **Skip when:** You only need static code generation with no browser checks.
- **Facts:** MCP server; MCP server (Node.js); free; Apache-2.0; established
- **Install:** `claude mcp add playwright npx @playwright/mcp@latest`
- **Page:** https://design.oryks.org/items/playwright-mcp.md

### 2. browser-testing-with-devtools (from Agent Skills)

- **Pick when:** You need console, network and performance data
- **What it does:** Inspects the live page through Chrome DevTools: DOM, console, network and performance.
- **Facts:** Agent skill; free; MIT; established; about 3,700 tokens to load
- **Needs:** the Chrome DevTools MCP server
- **Read without installing:** https://raw.githubusercontent.com/addyosmani/agent-skills/main/skills/browser-testing-with-devtools/SKILL.md
- **Install:** `npx skills add addyosmani/agent-skills --skill browser-testing-with-devtools`
- **Page:** https://design.oryks.org/items/browser-testing-with-devtools.md

### 3. webapp-testing (from Anthropic Skills)

- **Pick when:** You want Python Playwright scripts, no MCP server
- **What it does:** Tests a local web app with Playwright: clicks, screenshots and console logs.
- **Facts:** Agent skill; free; Apache-2.0 (per README); established; about 1,000 tokens to load
- **Needs:** Python and Playwright
- **Read without installing:** https://raw.githubusercontent.com/anthropics/skills/main/skills/webapp-testing/SKILL.md
- **Install:** `npx skills add anthropics/skills --skill webapp-testing`
- **Page:** https://design.oryks.org/items/webapp-testing.md

---
Read the page of your pick before you recommend it: it has the caveats. Checked 2027-01-02. All jobs: https://design.oryks.org/jobs.json
