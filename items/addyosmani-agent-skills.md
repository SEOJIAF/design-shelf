# Agent Skills (addyosmani/agent-skills)

> 26 engineering skills that cover a project from idea to launch: spec, plan, build, frontend, accessibility, testing, review, security, performance, deployment and monitoring. Each ends with proof that the work is done.

- **Type:** Agent skill
- **Framework:** Agent skills (Claude Code and other agents)
- **Maturity:** established (widely used and stable; safe default)
- **Pricing:** free: free
- **License:** MIT (MIT, Apache, ISC, BSD or Unlicense: fine for commercial use with the notice kept)
- **GitHub stars:** 126,593 (as of 2026-12-24)
- **Website:** https://skills.addy.ie
- **Repository:** https://github.com/addyosmani/agent-skills
- **Works on:** new work and existing work
- **Gives you:** Working code with evidence, or a completed checklist
- **Needs:** The Chrome DevTools MCP server for its browser skill
- **Context cost:** 2,000 to 5,400 tokens to load, depending on the skill you pick, plus any reference files
- **Added:** 2026-12-24 · **Source:** Instagram reel (reel DeumR-AE7Xy)

## Install

```sh
npx skills add addyosmani/agent-skills
```

## Use when

You want production checklists for security, performance, accessibility or launch, one at a time.

Suits requests like: "Is this ready to launch?", "Harden this login flow"

## Avoid when

You only need visual design help.

## Caveats

Install single skills with --skill. If the install fails with an SSH error, the README has a fix.

## Addy Osmani skills

Install only the one you need: `npx skills add addyosmani/agent-skills --skill <name>`

- `frontend-ui-engineering`: Builds accessible, responsive production UI with proper state handling. (3,200 tokens)
- `accessibility-engineering`: Audits an interface against WCAG 2.2 AA and fixes what fails. (2,000 tokens)
- `browser-testing-with-devtools`: Inspects the live page through Chrome DevTools: DOM, console, network and performance. Needs the Chrome DevTools MCP server. (3,700 tokens)
- `performance-optimization`: Measures first, then fixes load times, Core Web Vitals and slow queries. (4,200 tokens)
- `spec-driven-development`: Writes a spec before coding. (4,300 tokens)
- `test-driven-development`: Red, green, refactor. (4,300 tokens)
- `code-review-and-quality`: Reviews a change on five axes before merge. (5,400 tokens)
- `security-and-hardening`: Checks input handling, login, storage and dependencies for vulnerabilities. (4,400 tokens)
- `shipping-and-launch`: Pre-launch checklist, monitoring, rollout and rollback. (2,900 tokens)
- `interview-me`: Asks one question at a time until the request is clear. (3,800 tokens)

## Choose something else when

- [Superpowers (obra/superpowers)](https://design.oryks.org/items/superpowers.md): you want the process to run by itself
- [Matt Pocock Skills (mattpocock/skills)](https://design.oryks.org/items/mattpocock-skills.md): you want smaller skills

## Jobs it is a candidate for

- [Design a dashboard or app screen](https://design.oryks.org/jobs/product-ui.md)
- [Make it accessible](https://design.oryks.org/jobs/accessibility.md)
- [Let the agent see and test the page](https://design.oryks.org/jobs/see-the-page.md)
- [Give the agent a way of working](https://design.oryks.org/jobs/coding-process.md)

---
From The Design Shelf (https://design.oryks.org/#item=addyosmani-agent-skills). Full catalog: https://design.oryks.org/catalog.json
