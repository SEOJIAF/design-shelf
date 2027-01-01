# Platform Design Skills (ehmo)

Same page as https://design.oryks.org/items/platform-design-skills.md

> Eight skills with the design rules of each platform: iPhone, iPad, Mac, Apple Watch, Vision Pro, Apple TV, Android (Material Design 3) and the web (WCAG 2.2).

- **Type:** Agent skill
- **Framework:** Agent skills (Claude Code and other agents)
- **Maturity:** growing (actively developed with real adoption; check the changelog)
- **Pricing:** free: free — open-source MIT
- **License:** MIT (MIT, Apache, ISC, BSD, CC0 or Unlicense: fine for commercial use with the notice kept)
- **GitHub stars:** 722 (as of 2027-01-01)
- **Website:** https://github.com/ehmo/platform-design-skills
- **Repository:** https://github.com/ehmo/platform-design-skills
- **Works on:** new work and existing work
- **Gives you:** UI code or a review that follows the platform's guidelines
- **Needs:** nothing beyond the agent
- **Context cost:** 4,300 to 9,700 tokens to load, depending on the skill you pick, plus any reference files
- **Added:** 2026-12-27 · **Source:** Instagram reel (reel DhatIqkO-G_)

## Read without installing

Each skill in this pack has its own text: see the list below.

## Install

```sh
npx skills add ehmo/platform-design-skills
```

## Use when

You build or review a native app and want the agent to follow that platform's own rules.

Suits requests like: "Review this SwiftUI view against Apple's guidelines", "Check this Compose screen against Material Design"

## Avoid when

You want a visual style or a finished look, not platform rules.

## Caveats

Unofficial: rules distilled from Apple, Google and W3C guidelines, not written by them, so check the original when it matters. The iPhone skill does not mention Liquid Glass. The repo also holds a PDF of Apple's guidelines, which the MIT license may not cover.

## Platform Design Skills

Install only the one you need: `npx skills add ehmo/platform-design-skills --skill <name>`. "Text" is the skill itself, to read without installing.

- [ios-design-guidelines](https://design.oryks.org/items/ios-design-guidelines.md): Apple's rules for iPhone: navigation, sheets, gestures, Dynamic Type and Dark Mode in SwiftUI or UIKit. (9,000 tokens) [Text](https://raw.githubusercontent.com/ehmo/platform-design-skills/main/skills/ios/SKILL.md)
- [ipados-design-guidelines](https://design.oryks.org/items/ipados-design-guidelines.md): Apple's rules for iPad: multitasking, sidebars, pointer and keyboard. (6,400 tokens) [Text](https://raw.githubusercontent.com/ehmo/platform-design-skills/main/skills/ipados/SKILL.md)
- [macos-design-guidelines](https://design.oryks.org/items/macos-design-guidelines.md): Apple's rules for Mac apps: menu bar, windows, toolbars and shortcuts. (9,400 tokens) [Text](https://raw.githubusercontent.com/ehmo/platform-design-skills/main/skills/macos/SKILL.md)
- [watchos-design-guidelines](https://design.oryks.org/items/watchos-design-guidelines.md): Apple's rules for Apple Watch: glanceable screens, Digital Crown and complications. (4,300 tokens) [Text](https://raw.githubusercontent.com/ehmo/platform-design-skills/main/skills/watchos/SKILL.md)
- [visionos-design-guidelines](https://design.oryks.org/items/visionos-design-guidelines.md): Apple's rules for Vision Pro: windows, volumes, eye and hand input. (5,700 tokens) [Text](https://raw.githubusercontent.com/ehmo/platform-design-skills/main/skills/visionos/SKILL.md)
- [tvos-design-guidelines](https://design.oryks.org/items/tvos-design-guidelines.md): Apple's rules for Apple TV: focus, Siri Remote and viewing from the sofa. (4,900 tokens) [Text](https://raw.githubusercontent.com/ehmo/platform-design-skills/main/skills/tvos/SKILL.md)
- [android-design-guidelines](https://design.oryks.org/items/android-design-guidelines.md): Material Design 3 for Android: components, navigation and dynamic color in Compose or XML. (9,700 tokens) [Text](https://raw.githubusercontent.com/ehmo/platform-design-skills/main/skills/android/SKILL.md)
- [web-design-guidelines](https://design.oryks.org/items/web-design-guidelines.md): Web rules for accessibility (WCAG 2.2), responsive layout, forms and performance. (9,700 tokens) [Text](https://raw.githubusercontent.com/ehmo/platform-design-skills/main/skills/web/SKILL.md)

## Choose something else when

- [apple-design-skill (dickwu)](https://design.oryks.org/items/apple-design-skill-dickwu.md): you only design for Apple platforms
- [Jakub Krehel Skills (jakubkrehel/skills)](https://design.oryks.org/items/jakubkrehel-skills.md): you build for the web and want rules per craft

## Jobs it is a candidate for

- [Design a dashboard or app screen](https://design.oryks.org/jobs/product-ui.md)
- [Build a desktop app](https://design.oryks.org/jobs/desktop-app.md)
- [Make it feel like Apple](https://design.oryks.org/jobs/apple-look.md)
- [Make it accessible](https://design.oryks.org/jobs/accessibility.md)

---
From The Design Shelf (https://design.oryks.org/#item=platform-design-skills). Full catalog: https://design.oryks.org/catalog.json
