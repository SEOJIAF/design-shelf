# Make it feel like Apple

For requests like: "Apple style", "liquid glass", "iOS feel".

Listed by fit, not popularity. Compare each "Pick when" with this case and take the closest one that passes your stack, price, license and needs. "Default" is the pick when nothing else is closer.

## 1. apple-design (from Emil Kowalski Skills)

- **Pick when:** It should move and respond like iOS, on the web
- **What it does:** Apple-style interaction for the web: springs, momentum, interruptible transitions, translucent depth and optical type.
- **Facts:** Agent skill; free; MIT; established; about 5,700 tokens to load
- **Install:** `npx skills@latest add emilkowalski/skills --skill apple-design`
- **Card:** https://design.oryks.org/items/emil-kowalski-skills-incl-apple-design.md (covers the whole pack)

## 2. apple-design-skill (naplesblue)

- **Pick when:** It should look like apple.com
- **What it does:** Builds web pages in the current apple.com and macOS look: open white canvas, full-width bands, one clear focal point, thin lines instead of cards, and frosted glass only where layers overlap. Ships tokens, components and a self-check.
- **Skip when:** You need a check against Apple's guidelines, a native app, or a layout built from cards.
- **Facts:** Agent skill; free; MIT (LICENSE file; GitHub reports NOASSERTION); early; about 3,900 tokens to load
- **Install:** `git clone https://github.com/naplesblue/apple-design-skill.git ~/.claude/skills/apple-liquid-glass`
- **Card:** https://design.oryks.org/items/apple-design-skill-naplesblue.md

## 3. Liquid Glass UI

- **Pick when:** You want ready React glass controls and dialogs
- **What it does:** React WebGL2 refraction-shader UI component system with spring physics, tabs, range slider, dialogs, and page-turn sweep transitions.
- **Skip when:** You need low GPU use, broad old-browser support or a stable non-beta dependency.
- **Facts:** UI library; React 19, Tailwind CSS 4, WebGL2; free; MIT; growing
- **Card:** https://design.oryks.org/items/liquid-glass-ui.md

## 4. charles-liquid-glass (from Charles Skills)

- **Pick when:** You want one glass tile over a hero photo
- **What it does:** Puts a draggable liquid-glass tile over a web hero that bends the real photo and headline.
- **Facts:** Agent skill; free; MIT; early; about 3,400 tokens to load
- **Needs:** WebGL2; Node 18+ and Chrome to check it
- **Install:** `npx skills add LemonFace0309/charles-skills --skill charles-liquid-glass`
- **Card:** https://design.oryks.org/items/charles-skills-charles-design-laws.md (covers the whole pack)

## 5. apple-design-skill (dickwu)

- **Pick when:** Check it against Apple's guidelines, or it is a native app
- **What it does:** Reviews and improves iOS, macOS and cross-platform UI against 123 pages of Apple's Human Interface Guidelines, from code, screenshots, wireframes or Figma. Also builds new Apple-style HTML and CSS screens.
- **Skip when:** You only want fluid motion on the web, or a page that looks like apple.com.
- **Facts:** Agent skill; free; MIT; growing; about 8,600 tokens to load
- **Install:** `npx skills add dickwu/apple-design-skill`
- **Card:** https://design.oryks.org/items/apple-design-skill-dickwu.md

## 6. Apple Human Interface Guidelines & WWDC 2018 #803

- **Pick when:** You want the source material
- **What it does:** Official Apple HIG and WWDC 2018 Session 803 ('Designing Fluid Interfaces') behind the apple-design skill.
- **Skip when:** You need code.
- **Facts:** Reference; Reference (Apple docs and video); free; Apple Developer Documentation (proprietary); established
- **Card:** https://design.oryks.org/items/apple-human-interface-guidelines-wwdc-2018-803.md

## 7. ios-design-guidelines (from Platform Design Skills)

- **Pick when:** A native iPhone app that follows Apple's guidelines
- **What it does:** Apple's rules for iPhone: navigation, sheets, gestures, Dynamic Type and Dark Mode in SwiftUI or UIKit.
- **Facts:** Agent skill; free; MIT; growing; about 9,000 tokens to load
- **Install:** `npx skills add ehmo/platform-design-skills --skill ios-design-guidelines`
- **Card:** https://design.oryks.org/items/platform-design-skills.md (covers the whole pack)

---
Read the card of your pick before you recommend it: it has the caveats. Checked 2026-12-29. All jobs: https://design.oryks.org/jobs.json
