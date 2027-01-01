# ElevenLabs UI

> React components for voice and audio apps: orbs, live waveforms, audio players, voice buttons and conversation views. Built on shadcn/ui.

- **Type:** UI library
- **Framework:** React (Next.js), Tailwind CSS, shadcn/ui
- **Maturity:** growing (actively developed with real adoption; check the changelog)
- **Pricing:** free: free — open-source MIT components; the ElevenLabs voice API is separate: $0 tier without commercial use, commercial use from $6 a month
- **License:** MIT (MIT, Apache, ISC, BSD, CC0 or Unlicense: fine for commercial use with the notice kept)
- **GitHub stars:** 2,529 (as of 2027-01-01)
- **Website:** https://ui.elevenlabs.io
- **Repository:** https://github.com/elevenlabs/ui
- **Added:** 2027-01-01 · **Source:** Instagram reel (reel Dhj-FMqt7mA)

## Install

```sh
npx @elevenlabs/cli@latest components add orb
```

## Use when

You are building a voice agent, a transcription tool or an audio player.

## Avoid when

Your chat is text only, or you do not use React.

## Caveats

The setup guide assumes Next.js. Components that listen or talk need an ElevenLabs account, and its free tier does not allow commercial use.

## Alternatives

- [orb-ui (exprmntl — unrelated voice orb library)](https://design.oryks.org/items/orb-ui-exprmntl-unrelated-voice-orb-library.md): You are building a voice AI UI (Vapi, ElevenLabs, LiveKit) and want an audio-reactive orb.
- [OrbUI](https://design.oryks.org/items/orbui.md): You are building AI interfaces with streaming text, reasoning or orb states.
- [assistant-ui](https://design.oryks.org/items/assistant-ui.md): You want a complete ChatGPT-style chat in your own React app.

## Jobs it is a candidate for

- [Build a chat, voice or agent interface](https://design.oryks.org/jobs/ai-chat.md)

---
From The Design Shelf (https://design.oryks.org/#item=elevenlabs-ui). Full catalog: https://design.oryks.org/catalog.json
