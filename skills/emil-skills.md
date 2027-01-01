# Emil Kowalski Skills (incl. apple-design)

Same page as https://design.oryks.org/items/emil-kowalski-skills-incl-apple-design.md

> Pack of 18 skills for how an interface moves and feels: build an animation, time several together, gestures and sheets, fix jank or layout shift, remove needless motion, review motion code. Includes apple-design for fluid, spring-based interaction.

- **Type:** Agent skill
- **Framework:** Agent skill (Claude Code, Codex, Cursor)
- **Maturity:** established (widely used and stable; safe default)
- **Pricing:** free: free — open-source MIT skills repo (npx skills@latest add emilkowalski/skills)
- **License:** MIT (MIT, Apache, ISC, BSD, CC0 or Unlicense: fine for commercial use with the notice kept)
- **GitHub stars:** 67,408 (as of 2027-01-01)
- **Website:** https://aiforui.dev/skills/apple-design
- **Repository:** https://github.com/emilkowalski/skills
- **Works on:** new work and existing work
- **Gives you:** Edited motion code, or a report from the review skills
- **Needs:** nothing beyond the agent
- **Context cost:** 1,200 to 10,700 tokens to load, depending on the skill you pick, plus any reference files
- **Added:** 2026-12-21 · **Source:** Instagram reel (reel DerxrOmTkCt, DgQVS1SR235, DgTFLQespZg, DhQijQEROr4)

## Read without installing

Each skill in this pack has its own text: see the list below.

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

Install only the skill you need with --skill. Six older skills, such as animate and review-animations, were merged into emil-design-eng and improve-animations, so their old install commands no longer work. Not made by Apple: apple-design is distilled from Apple's public WWDC talks.

## Emil Kowalski skills

Install only the one you need: `npx skills@latest add emilkowalski/skills --skill <name>`. "Text" is the skill itself, to read without installing.

- [emil-design-eng](https://design.oryks.org/items/emil-design-eng.md): The main skill: builds and polishes one piece of UI. Decides whether to animate at all, then the curve, duration, exit and small details such as press states and popover origin. (3,700 tokens) [Text](https://raw.githubusercontent.com/emilkowalski/skills/main/skills/emil-design-eng/SKILL.md)
- [choreograph](https://design.oryks.org/items/choreograph.md): Times several elements that move together, such as a hero entrance, a staggered list or a multi-step flow, so they read as one motion. (3,900 tokens) [Text](https://raw.githubusercontent.com/emilkowalski/skills/main/skills/choreograph/SKILL.md)
- [gestures](https://design.oryks.org/items/gestures.md): Builds drag, swipe, sheet, reorder and hold interactions that follow the finger and can be caught mid-way. (2,400 tokens) [Text](https://raw.githubusercontent.com/emilkowalski/skills/main/skills/gestures/SKILL.md)
- [apple-design](https://design.oryks.org/items/apple-design.md): Apple-style interaction for the web: springs, momentum, interruptible transitions, translucent depth and optical type. (5,700 tokens) [Text](https://raw.githubusercontent.com/emilkowalski/skills/main/skills/apple-design/SKILL.md)
- [break-ui](https://design.oryks.org/items/break-ui.md): Feeds a component worst-case data such as long names, zero items and huge numbers, adds a demo/worst-case toggle and reports what broke with fixes. (3,700 tokens) [Text](https://raw.githubusercontent.com/emilkowalski/skills/main/skills/break-ui/SKILL.md)
- [fix-layout-shift](https://design.oryks.org/items/fix-layout-shift.md): Records every layout shift on every page over a slow connection, fixes the cause and saves before/after video. Needs Playwright, ffmpeg and the app running. (3,600 tokens) [Text](https://raw.githubusercontent.com/emilkowalski/skills/main/skills/fix-layout-shift/SKILL.md)
- [mobile-native](https://design.oryks.org/items/mobile-native.md): Makes a web app feel native on a phone: sticky hover, tap flashes, 100vh, input zoom, notch and pull-to-refresh fixes. (4,200 tokens) [Text](https://raw.githubusercontent.com/emilkowalski/skills/main/skills/mobile-native/SKILL.md)
- [animate-expo](https://design.oryks.org/items/animate-expo.md): Builds animation, gestures and haptics in React Native and Expo with Reanimated. (4,500 tokens) [Text](https://raw.githubusercontent.com/emilkowalski/skills/main/skills/animate-expo/SKILL.md)
- [prototype](https://design.oryks.org/items/emil-prototype.md): Builds several different versions of one UI piece behind a live picker so you can choose. (2,000 tokens) [Text](https://raw.githubusercontent.com/emilkowalski/skills/main/skills/prototype/SKILL.md)
- [ui-research](https://design.oryks.org/items/ui-research.md): Studies how the best products solve a UI question and returns one recommendation with exact values. Needs web access. (2,300 tokens) [Text](https://raw.githubusercontent.com/emilkowalski/skills/main/skills/ui-research/SKILL.md)
- [pick-ui-library](https://design.oryks.org/items/pick-ui-library.md): Picks a frontend library from Emil's own short list: primitives, toasts, drawers, charts, drag and drop, state. (1,200 tokens) [Text](https://raw.githubusercontent.com/emilkowalski/skills/main/skills/pick-ui-library/SKILL.md)
- [animation-vocabulary](https://design.oryks.org/items/animation-vocabulary.md): Turns a vague description of a motion effect into its proper name. (3,400 tokens) [Text](https://raw.githubusercontent.com/emilkowalski/skills/main/skills/animation-vocabulary/SKILL.md)
- [learn-taste](https://design.oryks.org/items/learn-taste.md): Turns the design corrections from a session into lasting rules in DESIGN.md, a skill or a lint check. (2,300 tokens) [Text](https://raw.githubusercontent.com/emilkowalski/skills/main/skills/learn-taste/SKILL.md)
- [ask-sonner](https://design.oryks.org/items/ask-sonner.md): Installs, styles and troubleshoots Sonner toasts. (1,800 tokens) [Text](https://raw.githubusercontent.com/emilkowalski/skills/main/skills/ask-sonner/SKILL.md)
- [ask-emil](https://design.oryks.org/items/ask-emil.md): Router that says which skill in this pack fits. (1,500 tokens) [Text](https://raw.githubusercontent.com/emilkowalski/skills/main/skills/ask-emil/SKILL.md)
- [write-swift](https://design.oryks.org/items/write-swift.md): Modern Swift: concurrency, API design, performance and testing. Not a design skill. (10,700 tokens) [Text](https://raw.githubusercontent.com/emilkowalski/skills/main/skills/write-swift/SKILL.md)
- [improve-animations performance](https://design.oryks.org/items/improve-animations-performance.md): Finds why a web animation drops frames and moves it to cheap properties off the main thread. (4,500 tokens) [Text](https://raw.githubusercontent.com/emilkowalski/skills/main/skills/improve-animations/PERFORMANCE.md)
- [improve-animations interrupt](https://design.oryks.org/items/improve-animations-interrupt.md): Interrupts every animation halfway, finds the ones that jump, restart or block clicks, and fixes them. (2,250 tokens) [Text](https://raw.githubusercontent.com/emilkowalski/skills/main/skills/improve-animations/INTERRUPT.md)
- [improve-animations remove](https://design.oryks.org/items/improve-animations-remove.md): Takes out motion an interface does not need. Only subtracts, never adds or retunes. (3,750 tokens) [Text](https://raw.githubusercontent.com/emilkowalski/skills/main/skills/improve-animations/REMOVE.md)
- [improve-animations find](https://design.oryks.org/items/improve-animations-find.md): Lists places that should animate but do not, with exact values. Report only. (3,400 tokens) [Text](https://raw.githubusercontent.com/emilkowalski/skills/main/skills/improve-animations/FIND.md)
- [improve-animations audit](https://design.oryks.org/items/improve-animations-audit.md): Audits all motion in a codebase and writes fix plans for other agents. Does not edit code. (3,100 tokens) [Text](https://raw.githubusercontent.com/emilkowalski/skills/main/skills/improve-animations/AUDIT.md)
- [improve-animations review](https://design.oryks.org/items/improve-animations-review.md): Strict review of motion code in a change, against a high bar. Report only. (3,300 tokens) [Text](https://raw.githubusercontent.com/emilkowalski/skills/main/skills/improve-animations/REVIEW.md)
- [find-me-a-prompt](https://design.oryks.org/items/find-me-a-prompt.md): Finds which of 18 ready prompts from aiforui.dev fits your project, then runs the one you pick. (2,300 tokens) [Text](https://raw.githubusercontent.com/emilkowalski/skills/main/skills/find-me-a-prompt/SKILL.md)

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
