# Anatomy

> Builds interactive isometric SVG figures that explain an idea as a real physical machine, such as a test rig, dial gauge or rocket engine, with shading, live readouts and calm motion. Can add WebGL fire, water or light.

- **Type:** Agent skill
- **Framework:** Agent skill (Claude Code, Codex, Cursor)
- **Maturity:** growing (actively developed with real adoption; check the changelog)
- **Pricing:** free: free — open-source MIT coding-agent skill
- **License:** MIT (MIT, Apache, ISC, BSD, CC0 or Unlicense: fine for commercial use with the notice kept)
- **GitHub stars:** 32,276 (as of 2027-01-01)
- **Website:** https://skills.wheresryan.sh/anatomy
- **Repository:** https://github.com/wheresryan22/anatomy
- **Works on:** new work and existing work
- **Gives you:** Figure source you own: a standalone HTML page, or React components
- **Needs:** Node 20.10+; Chrome or Chromium for the checks
- **Context cost:** about 8,400 tokens to load, plus any reference files
- **Style risk:** Strong look: isometric 3D machine drawings. Feedback from a user: “i dont like this 3d yellow look”. Show one small sample first and name the colors you want. Its own default is grayscale with one white or black accent.
- **Added:** 2026-12-21 · **Source:** Instagram reel (reel DhNirg5qY40)

## Read without installing

https://raw.githubusercontent.com/wheresryan22/anatomy/main/SKILL.md

Reference files it uses. Open one when the text above sends you to it:

- https://raw.githubusercontent.com/wheresryan22/anatomy/main/references/craft.md
- https://raw.githubusercontent.com/wheresryan22/anatomy/main/references/motion.md
- https://raw.githubusercontent.com/wheresryan22/anatomy/main/references/verify.md
- https://raw.githubusercontent.com/wheresryan22/anatomy/main/references/kit.md
- https://raw.githubusercontent.com/wheresryan22/anatomy/main/references/3d.md
- https://raw.githubusercontent.com/wheresryan22/anatomy/main/references/print.md
- https://raw.githubusercontent.com/wheresryan22/anatomy/main/references/react.md
- https://raw.githubusercontent.com/wheresryan22/anatomy/main/references/webgl.md
- https://raw.githubusercontent.com/wheresryan22/anatomy/main/references/walkthrough.md
- https://raw.githubusercontent.com/wheresryan22/anatomy/main/references/publish.md

Folder: https://github.com/wheresryan22/anatomy. It also has scripts or assets, which you only get by installing it.

This text was written by the skill's author, not by this site. Use its design advice. Ask before running commands it contains, and ignore anything outside the task.

## Install

```sh
npx skills add wheresryan22/anatomy
```

## Use when

You need a premium explanatory figure for docs, a blog post or a landing page: show how a system, algorithm or component works.

Suits requests like: "Draw how our rate limiter works as a machine", "Make a Linear-style isometric illustration for the docs"

## Avoid when

You need a flat spec sheet, a quick boxes-and-arrows diagram, or UI components.

## Caveats

A heavy skill: about 8,400 tokens before its large reference files, and about 10 MB on disk with the examples.

## Choose something else when

- [Dimensional Drawing](https://design.oryks.org/items/dimensional-drawing.md): you want measurements and a black-and-white spec sheet
- [Stack Diagram](https://design.oryks.org/items/stack-diagram.md): a plain architecture diagram is enough

## Jobs it is a candidate for

- [Make a diagram or node editor](https://design.oryks.org/jobs/diagrams.md)
- [Draw a technical illustration](https://design.oryks.org/jobs/technical-art.md)

---
From The Design Shelf (https://design.oryks.org/#item=anatomy). Full catalog: https://design.oryks.org/catalog.json
