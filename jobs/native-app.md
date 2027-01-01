# Build a desktop app

Same page as https://design.oryks.org/jobs/desktop-app.md

"Text" is the skill itself, to read without installing. Best fit first: take the closest line that suits your stack, price and license. More on any of them: https://design.oryks.org/items/<name>.md, with the name in `code`.

1. **Tauri** (`tauri`): Default: you have a web UI and want a small, fast app. free, permissive, established.
2. **Electron** (`electron`): It must look the same everywhere, or the team only writes JavaScript. free, permissive, established.
3. **SwiftUI** (`swiftui`): Mac only, and it should feel native. free, license: proprietary, established.
4. **WinUI 3** (`winui`): Windows only, and it should feel native. free, permissive, established.
5. **Flutter** (`flutter`): One custom design for phones and desktops. free, permissive, established.
6. **Avalonia** (`avalonia`): The team writes .NET and it is not only for Windows. freemium, license: open-core, established.
7. **Wails** (`wails`): The team writes Go. free, permissive, established.
8. **Electrobun** (`electrobun`): A small app in TypeScript, and a young tool is fine. free, permissive, early.
9. **Slint** (`slint`): A light native app in Rust or C++. freemium, license: conditions, growing.
10. **macos-design-guidelines** (`macos-design-guidelines`): The agent should follow Apple’s rules for Mac apps. free, permissive, growing, 9,400 tokens. [Text](https://raw.githubusercontent.com/ehmo/platform-design-skills/main/skills/macos/SKILL.md)
11. **winui-design** (`winui-design`): The agent should design WinUI 3 screens correctly. free, permissive, early, 3,300 tokens. [Text](https://raw.githubusercontent.com/microsoft/winappCli/main/plugins/winui/agent-plugin/skills/winui-design/SKILL.md)

Wrong job? If you only need the screens designed: [Design a dashboard or app screen](https://design.oryks.org/jobs/product-ui.md).

## Details

For requests like: "make a Mac app", "turn this website into a desktop app", "native Windows app".

### 1. Tauri

- **Pick when:** Default: you have a web UI and want a small, fast app
- **What it does:** Turns a web interface into a small desktop app for Windows, macOS and Linux, and also iOS and Android. It uses the browser engine already on the computer, so an app can start at about 600 KB.
- **Skip when:** Every user must see exactly the same rendering, or nobody can touch Rust (use Electron).
- **Facts:** Tool; Any web framework; Rust; free; Apache-2.0 OR MIT; established
- **Install:** `npm create tauri-app@latest`
- **Page:** https://design.oryks.org/items/tauri.md

### 2. Electron

- **Pick when:** It must look the same everywhere, or the team only writes JavaScript
- **What it does:** Builds desktop apps for Windows, macOS and Linux from web code, with its own copy of Chromium and Node.js. The app looks the same everywhere.
- **Skip when:** Download size or memory matters most (use Tauri or Electrobun).
- **Facts:** Tool; JavaScript, TypeScript, any web framework; free; MIT; established
- **Install:** `npm i -D electron`
- **Page:** https://design.oryks.org/items/electron.md

### 3. SwiftUI

- **Pick when:** Mac only, and it should feel native
- **What it does:** Apple’s own way to build native apps for Mac, iPhone, iPad and Apple Watch. You get real system controls, dark mode and accessibility without extra work.
- **Skip when:** You also need Windows or Linux.
- **Facts:** UI library; Swift (macOS, iOS); free; Proprietary (part of the Apple SDK) (proprietary); established
- **Page:** https://design.oryks.org/items/swiftui.md

### 4. WinUI 3

- **Pick when:** Windows only, and it should feel native
- **What it does:** Microsoft’s recommended native interface for new Windows apps, with Fluent Design controls, dark mode and accessibility built in.
- **Skip when:** You also need macOS or Linux (use Avalonia).
- **Facts:** UI library; C# or C++, XAML (Windows); free; MIT; established
- **Install:** `winget install --id Microsoft.WinAppCli --exact --source winget`, then `winapp new`
- **Page:** https://design.oryks.org/items/winui.md

### 5. Flutter

- **Pick when:** One custom design for phones and desktops
- **What it does:** Google’s toolkit for one app on Windows, macOS, Linux, phones and the web. It draws every control itself, so the design is the same everywhere.
- **Skip when:** The app must look like a native Mac or Windows app, or you want to reuse web code.
- **Facts:** UI library; Dart; free; BSD-3-Clause; established
- **Install:** `flutter create my_app`
- **Page:** https://design.oryks.org/items/flutter.md

### 6. Avalonia

- **Pick when:** The team writes .NET and it is not only for Windows
- **What it does:** Builds .NET apps for Windows, macOS, Linux, phones and the web from one codebase. It feels familiar if you know WPF, and draws its own controls.
- **Skip when:** It is a Windows-only app (use WinUI 3) or you want web code.
- **Facts:** UI library; C#, .NET, XAML; freemium; MIT (framework; the Plus and Pro tools are commercial) (open-core); established
- **Install:** `dotnet new install Avalonia.Templates`, then `dotnet new avalonia.app -o MyApp`
- **Page:** https://design.oryks.org/items/avalonia.md

### 7. Wails

- **Pick when:** The team writes Go
- **What it does:** Builds desktop apps with Go behind a web interface, packed into one file. Your page can call Go functions directly.
- **Skip when:** You do not use Go (use Tauri or Electron).
- **Facts:** Tool; Go; any web framework; free; MIT; established
- **Install:** `go install github.com/wailsapp/wails/v3/cmd/wails3@latest`
- **Page:** https://design.oryks.org/items/wails.md

### 8. Electrobun

- **Pick when:** A small app in TypeScript, and a young tool is fine
- **What it does:** Builds small desktop apps in TypeScript with a web interface, using the system’s own browser engine. A simple app is about 1 MB.
- **Skip when:** You need a long track record (use Electron or Tauri).
- **Facts:** Tool; TypeScript, Rust, Go or Zig; any web framework; free; MIT; early
- **Install:** `curl -fsSL https://hutch.blackboard.sh/hutch/install.sh | sh`, then `hutch electrobun init`
- **Page:** https://design.oryks.org/items/electrobun.md

### 9. Slint

- **Pick when:** A light native app in Rust or C++
- **What it does:** Light toolkit for native interfaces, written in its own simple design language with a live preview. Runs on desktops and also on small devices.
- **Skip when:** You want a large set of ready controls, or cannot show a credit or pay.
- **Facts:** UI library; Rust, C++, JavaScript, Python; freemium; GPL-3.0, or royalty-free with a visible Slint credit, or commercial (conditions); growing
- **Install:** `cargo add slint`
- **Page:** https://design.oryks.org/items/slint.md

### 10. macos-design-guidelines (from Platform Design Skills)

- **Pick when:** The agent should follow Apple’s rules for Mac apps
- **What it does:** Apple's rules for Mac apps: menu bar, windows, toolbars and shortcuts.
- **Facts:** Agent skill; free; MIT; growing; about 9,400 tokens to load
- **Read without installing:** https://raw.githubusercontent.com/ehmo/platform-design-skills/main/skills/macos/SKILL.md (1 reference files on its page)
- **Install:** `npx skills add ehmo/platform-design-skills --skill macos-design-guidelines`
- **Page:** https://design.oryks.org/items/macos-design-guidelines.md

### 11. winui-design (from WinUI skills)

- **Pick when:** The agent should design WinUI 3 screens correctly
- **What it does:** Chooses controls, navigation, layout and theming for a WinUI 3 screen, and checks that each API exists.
- **Facts:** Agent skill; free; MIT; early; about 3,300 tokens to load
- **Read without installing:** https://raw.githubusercontent.com/microsoft/winappCli/main/plugins/winui/agent-plugin/skills/winui-design/SKILL.md (3 reference files on its page)
- **Install:** `claude plugin marketplace add microsoft/win-dev-skills`, then `claude plugin install winui@win-dev-skills`
- **Page:** https://design.oryks.org/items/winui-design.md

---
Read the page of your pick before you recommend it: it has the caveats. Checked 2027-01-01. All jobs: https://design.oryks.org/jobs.json
