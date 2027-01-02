# AI app UI stack

> Chat, streaming, reasoning and agent interfaces. One pick per role. Drop what your project does not need or already has.

This site is a catalog to pick tools from, not a style to copy. Take the look of your work from the brief, the project and the tool you pick, never from this site.

1. **AI components: [KokonutUI](https://design.oryks.org/items/kokonutui.md).** Chat and agent components on a shadcn stack. freemium; MIT (free components); commercial license for Pro (open-core); growing. Skill text: https://raw.githubusercontent.com/kokonut-labs/kokonutui/main/plugins/kokonutui/skills/kokonutui/SKILL.md
2. **Agent components: [AffectUI](https://design.oryks.org/items/affectui.md).** Single-file agent and tool-call components. freemium; MIT (free tier); Commercial license (Pro) (open-core); early. Skill text: https://raw.githubusercontent.com/flohoeller/affectui/main/skills/affectui/SKILL.md
3. **Motion for AI: [OrbUI](https://design.oryks.org/items/orbui.md).** Streaming text, reasoning and orb states. freemium; Proprietary (commercial license; client work permitted on free & paid) (proprietary); early.
4. **Base components: [shadcn/ui](https://design.oryks.org/items/shadcn-ui.md).** Inputs, dialogs and menus around the chat. free; MIT; established. Install: `npx shadcn@latest init`. Skill text: https://raw.githubusercontent.com/shadcn-ui/ui/main/skills/shadcn/SKILL.md
5. **Animation: [Motion](https://design.oryks.org/items/motion.md).** Message enter and layout animation. freemium; MIT; established. Install: `npm i motion`.
6. **Notifications: [Sonner](https://design.oryks.org/items/sonner.md).** Status toasts for runs and errors. free; MIT; established. Install: `npm i sonner`.

## Watch out

- **KokonutUI:** Pro components (kokonutui.pro/pricing) are paid, commercially licensed and non-refundable.
- **AffectUI:** Requires React 19. Only 75 of 320+ items are free/MIT; full Pro library is one-time $249 individual / $699 team.
- **OrbUI:** Closed-source; sign-in required even to copy free components. Do NOT confuse with unrelated MIT repo exprmntl/orb-ui (voice AI orbs, 105 stars).
- **shadcn/ui:** Component code is copied into your repo; underlying primitives (Radix UI / Base UI) are separate dependencies.
- **Motion:** dqnamo Lab pins ^12.40.0; npm latest is 15.0.3.
- **Sonner:** Client-only: mount a single <Toaster /> at the root. React Strict Mode's double effects can duplicate toasts. Pass theme explicitly. Verified active by Scout research on 22 Dec 2026.

---
Same stack for people: https://design.oryks.org/?stack=ai-app-ui. Checked 2027-01-02. Other stacks: [Landing page](https://design.oryks.org/stacks/landing-page.md), [Dashboard](https://design.oryks.org/stacks/dashboard.md), [3D hero](https://design.oryks.org/stacks/3d-hero.md), [Design system](https://design.oryks.org/stacks/design-system.md), [Agent design review](https://design.oryks.org/stacks/agent-design-review.md).
