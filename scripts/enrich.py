# One-off: adds slug, use_when, avoid_when, alternatives, install, framework, maturity, added to src/data.json.
# Re-runnable: it overwrites those fields only. Hand-written judgement lives in E below.
import json, sys
P = sys.argv[1]
SK = 'Agent skill (Claude Code, Codex, Cursor)'
WEB = 'Website (browse only)'
R = 'React'
E = {
 'taste-skill-leonxlnx-taste-skill': (SK,'established','You want an agent to choose a distinctive art direction and check its own output in a browser.','You only need small polish fixes on an existing design system.',None,['impeccable','unslop']),
 'shadcn-ui': ('React, Tailwind CSS','established','You need accessible, editable base components you own in your repo.','You cannot use Tailwind, or want a versioned npm dependency instead of copied code.','npx shadcn@latest init',['base-ui','kokonutui','cult-ui']),
 'impeccable': (SK,'established','You want an agent to polish layout, type and colour or audit a frontend.','You need art direction from scratch rather than refinement.',None,['taste-skill-leonxlnx-taste-skill','unslop']),
 'three-js': ('JavaScript (WebGL, WebGPU)','established','You need full control over a 3D scene, shaders or WebGPU in plain JS.','You are in React and want declarative scenes (use React Three Fiber), or only need a simple effect.','npm i three',['react-three-fiber','paper-shaders']),
 'emil-kowalski-skills-incl-apple-design': (SK,'established','You want an agent to build fluid, Apple-like motion and interaction.','The job is static content with no interaction to design.','npx skills@latest add emilkowalski/skills',['charles-skills-charles-ux-animation','apple-design-skill-dickwu']),
 'playwright-mcp': ('MCP server (Node.js)','established','Your agent needs to open, click through and screenshot a real browser to verify UI.','You only need static code generation with no browser checks.','claude mcp add playwright npx @playwright/mcp@latest',['figma-mcp-server-guide']),
 'gsap': ('JavaScript (any framework)','established','You need timelines, scroll-driven choreography or SVG morphing at production quality.','A few hover or enter transitions are enough (CSS or Motion is lighter).','npm i gsap',['motion','anime-js','lenis']),
 'unslop': (SK,'growing','An interface looks AI-generated and needs its generic tells removed.','You are starting a new design with no existing UI to audit.',None,['impeccable','taste-skill-leonxlnx-taste-skill']),
 'anatomy': (SK,'growing','You want an agent to produce structured visual breakdowns or diagrams of a subject.','You need production UI components.',None,['dimensional-drawing','stack-diagram']),
 'maptoposter': ('Python CLI','growing','You want printable minimalist map posters from real geographic data.','You need an interactive web map.',None,['spectral-js']),
 'pixelfx': ('JavaScript (canvas)','growing','You need ready pixel-art VFX (fire, explosions, magic) for a game or playful UI.','The product has a clean corporate look.',None,['pixelcore','ascii-rest']),
 'apple-design-skill-dickwu': (SK,'growing','You want an agent to review UI against Apple’s Human Interface Guidelines across platforms.','You are not targeting an Apple-like look.',None,['emil-kowalski-skills-incl-apple-design','apple-design-skill-naplesblue']),
 'liquid-glass-ui': ('React 19, Tailwind CSS 4, WebGL2','growing','You want refractive Liquid Glass controls and dialogs with spring physics.','You need low GPU use, broad old-browser support or a stable non-beta dependency.',None,['shadcn-ui','beui']),
 'transitions-dev': ('React, CSS','growing','You want copy-paste UI transitions plus an agent skill to apply them.','You need code you may redistribute (custom non-redistribution license).',None,['motion-primitives','animate-ui']),
 'css-doodle': ('Web component (CSS)','established','You want generative CSS patterns and textures without canvas code.','You need precise, data-driven graphics.','npm i css-doodle',['ascii-rest','paper-shaders']),
 'canvas-ui': ('TypeScript (canvas)','growing','You want canvas-driven visual components with rich interaction.','You need accessible form controls and plain DOM semantics.',None,['react-bits','beui']),
 'libraries-dev': ('React (shaders)','growing','You want shader-based effects for AI apps, such as image-generation dissolves.','You need general-purpose UI components.',None,['paper-shaders','transitions-dev']),
 'hairline': ('TypeScript','growing','You want precise fine-line motion and detailing on UI.','You need a full animation engine with timelines.',None,['tegaki','motion']),
 'paper-shaders': ('React, vanilla JS (WebGL)','growing','You need lightweight shader backgrounds such as mesh gradients without a 3D library.','You need a full 3D scene (use Three.js or React Three Fiber).','npm i @paper-design/shaders-react',['cobe','glsl-studies','three-js']),
 'tegaki': ('TypeScript','growing','You want handwriting or stroke-drawing animations.','You need general UI transitions.',None,['hairline','anime-js']),
 'pixelcore': (SK,'growing','You want an agent to generate pixel-art sprites or retro game worlds.','The product needs a clean, modern UI style.',None,['pixelfx']),
 'stack-diagram': ('Web tool','growing','You need a quick architecture or stack diagram from one sentence.','You need an editable, interactive diagram in your own app (use XYFlow).',None,['xyflow','anatomy']),
 'evil-charts': ('React, Tailwind CSS, shadcn/ui','growing','You want animated, shadcn-styled charts in a React dashboard.','You need huge datasets or non-React charts (use Apache ECharts directly).',None,['apache-echarts','observable-plot']),
 'figma-mcp-server-guide': ('MCP server (Figma)','growing','Your agent should read Figma frames and turn them into code.','There is no Figma file for the project.',None,['playwright-mcp']),
 'dimensional-drawing': (SK,'early','You want an agent to make isometric or dimensional technical illustrations.','You need UI components.',None,['anatomy','stack-diagram']),
 'glsl-studies': ('GLSL','early','You want shader references and examples to learn from or adapt.','You need a packaged, drop-in component.',None,['paper-shaders','three-js']),
 'beui': (R,'early','You want playful, creative animated React components.','You need a conservative, enterprise-grade design system.',None,['react-bits','hover-dev']),
 'affectui': ('React 19','early','You are building agent or AI chat interfaces and want single-file components.','You need a broad general-purpose component library.',None,['kokonutui','orbui','boardui']),
 'boardui': (R,'early','You need a design system for agentic interfaces and data-rich dashboards.','You only need a handful of marketing components.',None,['affectui','shadcn-ui']),
 'uiarc': (R,'early','You want curated React motion components with a CLI and MCP install path.','You want to avoid newer, less proven libraries.',None,['motion-primitives','animate-ui']),
 'ascii-rest': ('TypeScript','early','You want ASCII-art motion pieces for a distinctive, playful look.','The product needs a polished corporate tone.',None,['css-doodle','pixelfx']),
 'spectral-js': ('JavaScript','early','You want realistic pigment-style colour mixing and gradients.','Ordinary CSS gradients are good enough.','npm i spectral.js',['open-props']),
 'cloud-lab': ('JavaScript (WebGL)','early','You want a volumetric cloud or atmosphere effect to learn from or adapt.','You need a maintained, packaged component.',None,['three-js','paper-shaders']),
 'looseleaf': ('TypeScript','early','You want small, lightweight MIT UI components.','You need a widely adopted, well-documented system.',None,['shadcn-ui','base-ui']),
 'charles-skills-charles-ux-animation': (SK,'early','You want an agent to apply concrete micro-interaction rules to UI animation.','The job has no motion to design.','npx skills add LemonFace0309/charles-skills --skill charles-ux-animation',['emil-kowalski-skills-incl-apple-design','charles-skills-charles-design-laws']),
 'apple-design-skill-naplesblue': (SK,'early','You want an alternative take on an Apple design skill.','You want the better-known option (dickwu or Emil Kowalski).',None,['apple-design-skill-dickwu','emil-kowalski-skills-incl-apple-design']),
 'bencho': (R,'early','You want interactive micro-interaction blocks with sound.','You need quiet, sound-free UI.',None,['kobra','bencho']),
 'orb-ui-exprmntl-unrelated-voice-orb-library': (R,'early','You are building a voice AI UI (Vapi, ElevenLabs, LiveKit) and want an audio-reactive orb.','You do not have a voice feature.',None,['orbui']),
 'originkit': ('React, Next.js, Vite, Framer','early','You want animated components with live visual customisation.','You need a proven, widely used library.',None,['react-bits','animate-ui']),
 'beui-native': ('React Native','early','You need animated components for a React Native app.','You are building for the web.',None,['beui']),
 '60fps': (WEB,'established','You need real examples of how apps animate a specific interaction.','You need code to install.',None,['mobbin','interface-craft']),
 'amoeba': ('macOS app','early','You want a multiplayer AI IDE on macOS for Claude Code or Codex.','You are on Windows or Linux, or need a library.',None,[]),
 'animations-dev': ('Course (web)','established','You want to learn web animation craft properly.','You need a component to drop in today.',None,['userinterface-wiki','interface-craft']),
 'apple-human-interface-guidelines-wwdc-2018-803': ('Reference (Apple docs and video)','established','You need the source principles for fluid, Apple-like interfaces.','You need code.',None,['emil-kowalski-skills-incl-apple-design','apple-design-skill-dickwu']),
 'awesmos': ('React, Tailwind CSS','growing','You need animated landing-page sections and hero blocks fast.','You need app UI such as forms and tables.',None,['hover-dev','react-bits']),
 'awwwards': (WEB,'established','You want high-craft website inspiration judged by experts.','You need component code.',None,['godly','dark-design']),
 'cosmos': (WEB,'growing','You want a mood board for brand or aesthetic direction.','You need UI patterns or code.',None,['mobbin','godly']),
 'eloyb-design-eloy-benoffi-portfolio': (WEB,'established','You want an example of an award-level GSAP portfolio.','You need anything reusable.',None,['awwwards']),
 'horizonx': ('Figma, React templates','growing','You want paid glass carousels, shader backgrounds and templates with Figma files.','You need free or open-source assets.',None,['paper-shaders','liquid-glass-ui']),
 'hover-dev': ('React, Tailwind CSS','established','You want polished animated components and micro-interactions for React and Tailwind.','You need only free components (some are paid).',None,['react-bits','awesmos']),
 'interface-craft': (WEB,'growing','You want interaction design principles (arcs, stagger) from a practitioner.','You need code.',None,['animations-dev','userinterface-wiki']),
 'kobra': (R,'early','You want interactive components with click sounds and an MCP install path.','You need silent, conventional UI.',None,['bencho']),
 'laws-of-ux': (WEB,'established','You need UX psychology principles to justify or review a design.','You need visual inspiration or code.',None,['charles-skills-charles-design-laws']),
 'mobbin': (WEB,'established','You need real-world mobile and web UI patterns and flows.','You need code or free unlimited access.',None,['60fps','refero-styles']),
 'motionsites': (WEB,'growing','You want prompts and templates for 3D or animated sites built by AI agents.','You need a maintained library.',None,['awesmos','react-bits']),
 'orbui': (R,'early','You are building AI interfaces with streaming text, reasoning or orb states.','You do not have an AI feature.',None,['affectui','kokonutui']),
 'refero-styles': (WEB,'growing','You want a ready design style to export as DESIGN.md for an agent.','You need component code.',None,['mobbin','godly']),
 'userinterface-wiki': (WEB,'growing','You want UI engineering notes on animation principles.','You need code to install.',None,['animations-dev','interface-craft']),
 'motion-primitives': ('React, Next.js, Tailwind CSS, shadcn/ui','growing','You want motion primitives that fit a shadcn and Tailwind stack.','You are not using React.',None,['animate-ui','motion']),
 'cult-ui': ('React, Next.js, Tailwind CSS, shadcn/ui','growing','You want distinctive shadcn-compatible components.','You need only the plain shadcn/ui defaults.',None,['shadcn-ui','kokonutui']),
 'animate-ui': ('React, Next.js, Tailwind CSS, shadcn/ui','growing','You want animated versions of common primitives for a shadcn stack.','You are not using React.',None,['motion-primitives','react-bits']),
 'react-bits': (R,'established','You want eye-catching interactive React components and backgrounds.','You need a sober enterprise look.',None,['hover-dev','animate-ui']),
 'dark-design': (WEB,'growing','You want dark-theme references with an eye for light and gradients.','The product uses a light theme only.',None,['godly','awwwards']),
 'godly': (WEB,'established','You want curated hero and web design inspiration with fast search.','You need code.',None,['awwwards','websites-on-display']),
 'minimal-gallery': (WEB,'established','You want minimalist references focused on type and whitespace.','The brief calls for loud, maximalist design.',None,['godly','websites-on-display']),
 'websites-on-display': (WEB,'growing','You want to filter references by style, typeface, colour or technology.','You need code.',None,['godly','minimal-gallery']),
 'dqnamo-lab': (R,'early','You want small copy-paste React experiments such as scramble text.','You need a maintained component library.',None,['react-bits','beui']),
 'motion': ('React, JavaScript','established','You need the standard React animation library for gestures, layout and exit animations.','You need heavy timeline or scroll choreography (GSAP is stronger).','npm i motion',['gsap','anime-js']),
 'phosphor-icons': ('React (also web, Vue)','established','You want a flexible icon family with several weights.','Your stack already uses Lucide via shadcn/ui.','npm i @phosphor-icons/react',['lucide']),
 'cnfast': ('JavaScript','early','You want a faster drop-in cn() classname helper.','The standard clsx plus tailwind-merge already works for you.','npm i cnfast',[]),
 'watermelon-ui': ('React 19, Tailwind CSS 4, Motion','early','You want animated shadcn-registry components on a React 19 and Tailwind 4 stack.','You need a stable, widely adopted library.',None,['kokonutui','animate-ui']),
 'kokonutui': ('React, Tailwind CSS, Motion, shadcn/ui','growing','You are building AI chat or agent UI on a shadcn stack.','You need classic app UI only.',None,['affectui','cult-ui']),
 'apache-echarts': ('JavaScript (Canvas, SVG)','established','You need powerful charts that handle large datasets in any framework.','A few simple charts in React (Evil Charts or Observable Plot are lighter).','npm i echarts',['observable-plot','evil-charts']),
 'anime-js': ('JavaScript (any framework)','established','You want a lightweight engine for CSS, SVG and canvas animation.','You are in React and want declarative animation (use Motion).','npm i animejs',['gsap','motion']),
 'charles-skills-charles-design-laws': (SK,'early','You want an agent to build and review UI against 20 UX laws.','You need visual art direction rather than UX rules.','npx skills add LemonFace0309/charles-skills --skill charles-design-laws',['laws-of-ux','impeccable']),
 'base-ui': ('React','growing','You need unstyled, accessible primitives you style yourself.','You want ready-styled components (use shadcn/ui on top).','npm i @base-ui/react',['shadcn-ui','floating-ui']),
 'sonner': ('React','established','You need toast notifications in React.','You are not using React.','npm i sonner',['shadcn-ui']),
 'numberflow': ('React, Vue, Svelte, JavaScript','growing','You want animated numbers, prices or counters.','You must support older browsers without modern CSS.','npm i @number-flow/react',['motion','anime-js']),
 'lenis': ('JavaScript, React, Vue','established','You want smooth scrolling on editorial or WebGL sites.','The site is an app or dashboard where native scrolling is better.','npm i lenis',['gsap']),
 'autoanimate': ('JavaScript, React, Vue, Svelte','established','You want list enter, exit and reorder animations with one line.','You need control over each animation, or animate table rows.','npm i @formkit/auto-animate',['motion']),
 'floating-ui': ('JavaScript, React, Vue','established','You are building your own tooltips, popovers or menus and need positioning.','You already use a component library that positions popups for you.','npm i @floating-ui/react',['base-ui']),
 'react-three-fiber': ('React','established','You need 3D scenes inside a React app.','You are not using React (use Three.js directly).','npm i three @react-three/fiber',['three-js','cobe']),
 'cobe': ('JavaScript, React (WebGL)','growing','You want a light rotating globe for a hero section.','You need a full map or many data points.','npm i cobe',['react-three-fiber','paper-shaders']),
 'xyflow': ('React, Svelte','established','You need node-based editors, diagrams or workflow canvases.','You need a static diagram (Stack Diagram is quicker).','npm i @xyflow/react',['stack-diagram']),
 'observable-plot': ('JavaScript (SVG)','growing','You want concise editorial or exploratory charts.','You need large datasets or rich interactivity (use Apache ECharts).','npm i @observablehq/plot',['apache-echarts','evil-charts']),
 'lucide': ('React, Vue, Svelte, JavaScript','established','You need a consistent stroke icon set, especially with shadcn/ui.','You need filled or multi-weight icons (use Phosphor).','npm i lucide-react',['phosphor-icons']),
 'jakubkrehel-skills': (SK,'growing','You want deep, domain-split UI polish, PR or viewport audits, or Figma-to-code with an agent.','You need one tiny rule, or have no browser or Figma MCP available.','npx skills add jakubkrehel/skills',['ibelick-skills','impeccable']),
 'interface-design': (SK,'growing','You are building dashboards, admin panels or SaaS tools and want consistent tokens across sessions.','You are designing landing, marketing or brand pages.','npx skills add https://github.com/dammyjay93/interface-design --skill interface-design',['impeccable','jakubkrehel-skills']),
 'ui-skills': ('CLI and MCP server (Node.js 22.19+)','growing','You want to discover and fetch just the smallest relevant skill through a CLI or MCP.','You expect npx skills add ibelick/ui-skills to install skills directly (use ibelick/skills).','npx ui-skills start',['ibelick-skills','jakubkrehel-skills']),
 'ibelick-skills': (SK,'growing','You want baseline UI, accessibility or motion-performance fixes, taste extraction, or a DESIGN.md.','You want the full 906-skill catalog (use UI Skills).','npx skills add ibelick/skills',['ui-skills','jakubkrehel-skills']),
 'open-props': ('CSS','growing','You want ready design tokens (easings, scales, gradients) as CSS variables.','You already have a complete design-token system.','npm i open-props',['spectral-js']),
}
d = json.load(open(P))
ids = [i['image'][7:-5] for i in d['items']]
missing = set(ids) - set(E); extra = set(E) - set(ids)
assert not missing and not extra, (missing, extra)
GH = 'https://github.com/'
for n, i in enumerate(d['items']):
    s = ids[n]
    fw, mat, uw, aw, inst, alts = E[s]
    if inst is None and i['type'] == 'skill' and (i['repo_url'] or '').startswith(GH):
        inst = 'npx skills add ' + i['repo_url'][len(GH):].strip('/')
    alts = [a for a in alts if a in E and a != s]
    i.update(slug=s, framework=fw, maturity=mat, use_when=uw, avoid_when=aw, install=inst, alternatives=alts,
             added='2026-12-21' if n < 62 else '2026-12-22')
json.dump(d, open(P, 'w'), ensure_ascii=False, indent=2)
print(len(d['items']), 'enriched;', sum(1 for i in d['items'] if i['install']), 'with install')
