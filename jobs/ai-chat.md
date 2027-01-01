# Build a chat, voice or agent interface

For requests like: "ChatGPT-style UI", "streaming messages", "voice assistant orb".

Listed by fit, not popularity. Compare each "Pick when" with this case and take the closest one that passes your stack, price, license and needs. "Default" is the pick when nothing else is closer.

## 1. KokonutUI

- **Pick when:** Default on a shadcn stack: chat and agent components
- **What it does:** React components built with Tailwind CSS, Motion and shadcn/ui, focused on AI chat and agent UI plus cards, buttons, media and backgrounds; installs via shadcn CLI or MCP.
- **Skip when:** You need classic app UI only.
- **Facts:** UI library; React, Tailwind CSS, Motion, shadcn/ui; freemium; MIT (free components); commercial license for Pro (open-core); growing
- **Card:** https://design.oryks.org/items/kokonutui.md

## 2. AffectUI

- **Pick when:** You want single-file agent and tool-call components
- **What it does:** Single-file, zero-dependency React 19 components built specifically for AI agents (agent trees, tool calls, traces, handoffs, approvals) with shadcn CLI & MCP.
- **Skip when:** You need a broad general-purpose component library.
- **Facts:** UI library; React 19; freemium; MIT (free tier); Commercial license (Pro) (open-core); early
- **Card:** https://design.oryks.org/items/affectui.md

## 3. OrbUI

- **Pick when:** You need streaming text, thinking and orb states
- **What it does:** Motion components built for AI interfaces (chat, streaming text, reasoning, orbs, agent faces, shader backgrounds) with Studio & prompts; same studio as Awesmos (Aashish Kumar / Zcut / Ditther).
- **Skip when:** You do not have an AI feature.
- **Facts:** UI library; React; freemium; Proprietary (commercial license; client work permitted on free & paid) (proprietary); early
- **Card:** https://design.oryks.org/items/orbui.md

## 4. orb-ui (exprmntl — unrelated voice orb library)

- **Pick when:** A voice app needs an orb that reacts to sound
- **What it does:** Audio-reactive React voice AI orb components with adapters for Vapi, ElevenLabs, LiveKit, Pipecat, OpenAI Realtime, and Gemini Live.
- **Skip when:** You do not have a voice feature.
- **Facts:** UI library; React; free; MIT; early
- **Card:** https://design.oryks.org/items/orb-ui-exprmntl-unrelated-voice-orb-library.md

## 5. Libraries.dev

- **Pick when:** You want shader effects such as image-generation reveals
- **What it does:** Shader & visual effect libraries for AI apps (e.g., image generation dissolve effects); same creator as Transitions.dev (Jakub Antalik).
- **Skip when:** You need general-purpose UI components.
- **Facts:** UI library; React (shaders); freemium; MIT (9 UI effect libs); Commercial restriction on 3 ML models (open-core); growing
- **Card:** https://design.oryks.org/items/libraries-dev.md

## 6. BoardUI

- **Pick when:** The chat sits inside a data-rich dashboard
- **What it does:** React design system for agentic interfaces and data-rich dashboards, including a working AI chat app example.
- **Skip when:** You only need a handful of marketing components.
- **Facts:** UI library; React; freemium; MIT (free core); Commercial license (Pro) (open-core); early
- **Card:** https://design.oryks.org/items/boardui.md

## 7. assistant-ui

- **Pick when:** You want a complete chat with streaming, threads and tool calls on your own backend
- **What it does:** React library for AI chat. Handles streaming replies, threads, tool calls and approvals, with ready-made or unstyled components, and works with the AI SDK, LangGraph and other backends.
- **Skip when:** You only need a few chat visuals.
- **Facts:** UI library; React, Tailwind CSS, shadcn/ui; free; MIT; established
- **Install:** `npx assistant-ui@latest init`
- **Card:** https://design.oryks.org/items/assistant-ui.md

## 8. ElevenLabs UI

- **Pick when:** Voice agents, waveforms and audio players
- **What it does:** React components for voice and audio apps: orbs, live waveforms, audio players, voice buttons and conversation views. Built on shadcn/ui.
- **Skip when:** Your chat is text only, or you do not use React.
- **Facts:** UI library; React (Next.js), Tailwind CSS, shadcn/ui; free; MIT; growing
- **Install:** `npx @elevenlabs/cli@latest components add orb`
- **Card:** https://design.oryks.org/items/elevenlabs-ui.md

## 9. Beautiful UI

- **Pick when:** Approval cards, task plans and thinking steps you copy by hand
- **What it does:** React components for AI products: thinking steps, streaming answers, approval cards, task lists, tool calls, prompt bars and agent plans. Made by Shane Levine at the design studio Turbo.
- **Skip when:** You want a package with updates, or the chat logic included (see assistant-ui).
- **Facts:** UI library; React, Tailwind CSS; free; MIT; early
- **Card:** https://design.oryks.org/items/beautiful-ui.md

---
Read the card of your pick before you recommend it: it has the caveats. Checked 2027-01-01. All jobs: https://design.oryks.org/jobs.json
