# Landing page stack

> A marketing or product landing page that feels crafted, not templated. One pick per role. Drop what your project does not need or already has.

This site is a catalog to pick tools from, not a style to copy. Take the look of your work from the brief, the project and the tool you pick, never from this site.

1. **Base components: [shadcn/ui](https://design.oryks.org/items/shadcn-ui.md).** Accessible buttons, forms and dialogs you own and restyle. free; MIT; established. Install: `npx shadcn@latest init`. Skill text: https://raw.githubusercontent.com/shadcn-ui/ui/main/skills/shadcn/SKILL.md
2. **Animation: [Motion](https://design.oryks.org/items/motion.md).** Enter, hover and layout animation in React. freemium; MIT; established. Install: `npm i motion`.
3. **Smooth scroll: [Lenis](https://design.oryks.org/items/lenis.md).** Editorial scroll feel; switch it off for reduced motion. free; MIT; established. Install: `npm i lenis`. Skill text: https://raw.githubusercontent.com/darkroomengineering/lenis/main/skills/lenis/SKILL.md
4. **Hero background: [Paper Shaders](https://design.oryks.org/items/paper-shaders.md).** Mesh-gradient or shader backdrop without a 3D library. free; Apache-2.0; growing. Install: `npm i @paper-design/shaders-react`.
5. **Icons: [Lucide](https://design.oryks.org/items/lucide.md).** Consistent stroke icons that match shadcn/ui. free; ISC (Feather-derived icons MIT); established. Install: `npm i lucide-react`.
6. **Inspiration: [Godly](https://design.oryks.org/items/godly.md).** Curated hero and landing references before you design. free; Proprietary (proprietary); established.
7. **Agent skill: [Taste Skill (Leonxlnx/taste-skill)](https://design.oryks.org/items/taste-skill-leonxlnx-taste-skill.md).** Gives the coding agent an art direction and a browser check. free; MIT; established. Install: `npx skills add Leonxlnx/taste-skill --skill design-taste-frontend`. Skill text: https://raw.githubusercontent.com/Leonxlnx/taste-skill/main/skills/taste-skill/SKILL.md

## Watch out

- **shadcn/ui:** Component code is copied into your repo; underlying primitives (Radix UI / Base UI) are separate dependencies.
- **Motion:** dqnamo Lab pins ^12.40.0; npm latest is 15.0.3.
- **Lenis:** With GSAP ScrollTrigger use scrub: true, not scrub: 1. Can feel unnatural on touch devices. Disable it for prefers-reduced-motion. Verified active by Scout research on 22 Dec 2026.
- **Paper Shaders:** README warns to pin your dependency version because breaking changes ship under 0.0.x versioning. Paper's cloud editor is separate from the OSS npm packages.
- **Lucide:** Keep the Feather license notice in your bundle. Trademarks still apply to brand logos. Verified active by Scout research on 22 Dec 2026.
- **Godly:** The classic godly.website now redirects to recent.design, a separate site. Most entries are /app pages. Owner not named.
- **Taste Skill (Leonxlnx/taste-skill):** Adds a hook that runs a Node check at the end of each turn. Full pages get at least eight sections unless you ask for fewer. New layouts need Node 22+.

---
Same stack for people: https://design.oryks.org/?stack=landing-page. Checked 2027-01-02. Other stacks: [Dashboard](https://design.oryks.org/stacks/dashboard.md), [3D hero](https://design.oryks.org/stacks/3d-hero.md), [Design system](https://design.oryks.org/stacks/design-system.md), [AI app UI](https://design.oryks.org/stacks/ai-app-ui.md), [Agent design review](https://design.oryks.org/stacks/agent-design-review.md).
