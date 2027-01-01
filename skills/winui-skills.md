# WinUI skills

> Microsoft’s seven skills for building Windows apps with an agent: design with Fluent controls, build and run, test, review, package and move from WPF.

- **Type:** Agent skill
- **Framework:** Agent skill (Claude Code, Codex)
- **Maturity:** early (new or small; pin versions and expect change)
- **Pricing:** free: free — open-source MIT
- **License:** MIT (MIT, Apache, ISC, BSD, CC0 or Unlicense: fine for commercial use with the notice kept)
- **GitHub stars:** 1,444 (as of 2027-01-01)
- **Website:** https://github.com/microsoft/winappCli/tree/main/plugins/winui
- **Repository:** https://github.com/microsoft/winappCli
- **Works on:** new work and existing work
- **Gives you:** A built and checked WinUI 3 app, or a review of one
- **Needs:** Windows, WinApp CLI 0.7+ and .NET SDK 8+
- **Context cost:** 1,400 to 5,400 tokens to load, depending on the skill you pick, plus any reference files
- **Added:** 2027-01-01 · **Source:** Scout research

## Read without installing

Each skill in this pack has its own text: see the list below.

## Install

```sh
claude plugin marketplace add microsoft/win-dev-skills
claude plugin install winui@win-dev-skills
```

## Use when

An agent is designing or building a WinUI 3 app.

Suits requests like: "Build a Windows settings screen", "Move this WPF app to WinUI 3"

## Avoid when

The app is WPF, WinForms, Electron or runs on other systems.

## Caveats

For WinUI 3 apps only, and building needs a Windows computer. The stars are for the WinApp command line repository that holds the skills.

## WinUI skills

They install together. "Text" is the skill itself, to read without installing.

- [winui-design](https://design.oryks.org/items/winui-design.md): Chooses controls, navigation, layout and theming for a WinUI 3 screen, and checks that each API exists. (3,300 tokens) [Text](https://raw.githubusercontent.com/microsoft/winappCli/main/plugins/winui/agent-plugin/skills/winui-design/SKILL.md)
- [winui-dev-workflow](https://design.oryks.org/items/winui-dev-workflow.md): Creates, builds and runs a WinUI 3 app and fixes build errors and crashes. Needs WinApp CLI 0.7+ on Windows. (1,900 tokens) [Text](https://raw.githubusercontent.com/microsoft/winappCli/main/plugins/winui/agent-plugin/skills/winui-dev-workflow/SKILL.md)
- [winui-setup](https://design.oryks.org/items/winui-setup.md): Installs and checks what you need to build WinUI 3 apps. Needs Windows. (1,900 tokens) [Text](https://raw.githubusercontent.com/microsoft/winappCli/main/plugins/winui/agent-plugin/skills/winui-setup/SKILL.md)
- [winui-ui-testing](https://design.oryks.org/items/winui-ui-testing.md): Writes and runs automated interface tests for Windows apps, with screenshots. Needs WinApp CLI 0.7+ on Windows. (5,400 tokens) [Text](https://raw.githubusercontent.com/microsoft/winappCli/main/plugins/winui/agent-plugin/skills/winui-ui-testing/SKILL.md)
- [winui-code-review](https://design.oryks.org/items/winui-code-review.md): Reviews WinUI 3 code for structure, accessibility, theming, security and speed. (1,400 tokens) [Text](https://raw.githubusercontent.com/microsoft/winappCli/main/plugins/winui/agent-plugin/skills/winui-code-review/SKILL.md)
- [winui-packaging](https://design.oryks.org/items/winui-packaging.md): Packages, signs and publishes a WinUI 3 app, including to the Microsoft Store. Needs WinApp CLI 0.7+ on Windows. (1,600 tokens) [Text](https://raw.githubusercontent.com/microsoft/winappCli/main/plugins/winui/agent-plugin/skills/winui-packaging/SKILL.md)
- [winui-wpf-migration](https://design.oryks.org/items/winui-wpf-migration.md): Moves a WPF app to WinUI 3 while keeping its behavior. Needs Windows and .NET SDK 8+. (2,400 tokens) [Text](https://raw.githubusercontent.com/microsoft/winappCli/main/plugins/winui/agent-plugin/skills/winui-wpf-migration/SKILL.md)

## Choose something else when

- [Platform Design Skills (ehmo)](https://design.oryks.org/items/platform-design-skills.md): the app is for Mac, iPhone or Android
- [Avalonia](https://design.oryks.org/items/avalonia.md): it must also run on macOS or Linux

## Jobs it is a candidate for

- [Build a desktop app](https://design.oryks.org/jobs/desktop-app.md)

---
From The Design Shelf (https://design.oryks.org/#item=winui-skills). Full catalog: https://design.oryks.org/catalog.json
