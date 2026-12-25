# Emil Kowalski Skills (incl. apple-design)

> Pack of 23 skills for how an interface moves and feels: build an animation, time several together, gestures and sheets, fix jank or layout shift, remove needless motion, review motion code. Includes apple-design for fluid, spring-based interaction.

- **Type:** Agent skill
- **Framework:** Agent skill (Claude Code, Codex, Cursor)
- **Maturity:** established (widely used and stable; safe default)
- **Pricing:** free: free — open-source MIT skills repo (npx skills@latest add emilkowalski/skills)
- **License:** MIT (MIT, Apache, ISC, BSD or Unlicense: fine for commercial use with the notice kept)
- **GitHub stars:** 67,408 (as of 2026-12-24)
- **Website:** https://aiforui.dev/skills/apple-design
- **Repository:** https://github.com/emilkowalski/skills
- **Works on:** new work and existing work
- **Gives you:** Edited motion code, or a report from the review skills
- **Needs:** nothing beyond the agent
- **Context cost:** 1,200 to 10,700 tokens to load, depending on the skill you pick, plus any reference files
- **Added:** 2026-12-21 · **Source:** Instagram reel (reel DerxrOmTkCt, DgQVS1SR235, DgTFLQespZg, DhQijQEROr4)

## Install

```sh
npx skills@latest add emilkowalski/skills
```

## Use when

Motion or touch is the job: an animation to build, a gesture that feels wrong, a stutter to fix, or an Apple-like feel on the web.

Suits requests like: "Make this drawer feel like iOS", "This list animation stutters", "What could be animated in this app?"

## Avoid when

The page is static, or the problem is colour, type or layout.

## Caveats

Install only the skill you need with --skill. Not made by Apple: apple-design is distilled from Apple's public WWDC talks.

## Emil Kowalski skills

Install only the one you need: `npx skills@latest add emilkowalski/skills --skill <name>`

- `animate`: Builds one animation from scratch: whether to animate at all, then tool, properties, curve, duration, interruption and exit. (3,000 tokens)
- `choreograph`: Times several elements that move together, such as a hero entrance, a staggered list or a multi-step flow, so they read as one motion. (3,900 tokens)
- `gestures`: Builds drag, swipe, sheet, reorder and hold interactions that follow the finger and can be caught mid-way. (2,400 tokens)
- `apple-design`: Apple-style interaction for the web: springs, momentum, interruptible transitions, translucent depth and optical type. (5,700 tokens)
- `animation-performance`: Finds why a web animation drops frames and moves it to cheap properties off the main thread. (3,500 tokens)
- `interrupt-ui`: Interrupts every animation halfway, finds the ones that jump, restart or block clicks, and fixes them. (1,300 tokens)
- `remove-animations`: Takes out motion an interface does not need. Only subtracts, never adds or retunes. (2,900 tokens)
- `find-animation-opportunities`: Lists places that should animate but do not, with exact values. Report only. (2,500 tokens)
- `improve-animations`: Audits all motion in a codebase and writes fix plans for other agents. Does not edit code. (2,200 tokens)
- `review-animations`: Strict review of motion code in a change, against a high bar. (2,100 tokens)
- `emil-design-eng`: General UI polish: press and hover states, popover origin, tooltip timing, drag details. For when no narrower skill fits. (7,000 tokens)
- `break-ui`: Feeds a component worst-case data such as long names, zero items and huge numbers, adds a demo/worst-case toggle and reports what broke with fixes. (3,700 tokens)
- `fix-layout-shift`: Records every layout shift on every page over a slow connection, fixes the cause and saves before/after video. Needs Playwright, ffmpeg and the app running. (3,600 tokens)
- `mobile-native`: Makes a web app feel native on a phone: sticky hover, tap flashes, 100vh, input zoom, notch and pull-to-refresh fixes. (4,200 tokens)
- `animate-expo`: Builds animation, gestures and haptics in React Native and Expo with Reanimated. (4,500 tokens)
- `prototype`: Builds several different versions of one UI piece behind a live picker so you can choose. (2,000 tokens)
- `ui-research`: Studies how the best products solve a UI question and returns one recommendation with exact values. Needs web access. (2,300 tokens)
- `pick-ui-library`: Picks a frontend library from Emil's own short list: primitives, toasts, drawers, charts, drag and drop, state. (1,200 tokens)
- `animation-vocabulary`: Turns a vague description of a motion effect into its proper name. (3,400 tokens)
- `learn-taste`: Turns the design corrections from a session into lasting rules in DESIGN.md, a skill or a lint check. (2,300 tokens)
- `ask-sonner`: Installs, styles and troubleshoots Sonner toasts. (1,800 tokens)
- `ask-emil`: Router that says which skill in this pack fits. (1,500 tokens)
- `write-swift`: Modern Swift: concurrency, API design, performance and testing. Not a design skill. (10,700 tokens)

## Choose something else when

- [Charles Skills (charles-ux-animation)](https://design.oryks.org/items/charles-skills-charles-ux-animation.md): you want one skill that covers timing, micro-interactions and UX laws together
- [apple-design-skill (dickwu)](https://design.oryks.org/items/apple-design-skill-dickwu.md): you need a check against Apple's written guidelines
- [Jakub Krehel Skills (jakubkrehel/skills)](https://design.oryks.org/items/jakubkrehel-skills.md): you want one small motion skill with exact values (better-motion)

## Jobs it is a candidate for

- [See how real apps solve a screen or flow](https://design.oryks.org/jobs/app-patterns.md)
- [Turn a look into rules agents follow](https://design.oryks.org/jobs/capture-style.md)
- [Add icons, toasts or another small part](https://design.oryks.org/jobs/small-parts.md)
- [Make motion feel right](https://design.oryks.org/jobs/motion-craft.md)
- [Fix janky or excessive motion](https://design.oryks.org/jobs/fix-motion.md)
- [Make it feel like Apple](https://design.oryks.org/jobs/apple-look.md)
- [Learn the principles](https://design.oryks.org/jobs/learn-design.md)
- [Polish a UI that works](https://design.oryks.org/jobs/polish.md)
- [Make it work on every screen](https://design.oryks.org/jobs/responsive.md)
- [Test states and edge cases](https://design.oryks.org/jobs/stress-test.md)
- [Try versions and edit by hand](https://design.oryks.org/jobs/variants.md)

---
From The Design Shelf (https://design.oryks.org/#item=emil-kowalski-skills-incl-apple-design). Full catalog: https://design.oryks.org/catalog.json
