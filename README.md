# THE MODERATOR

A psychological horror about the night **shift** of a stream moderator.
You moderate NyanBun — Mia's late-night stream. You see her room. She doesn't see what's in it.

Entry for **GitHub Game Off 2026** (theme: **SHIFT**): you work the night shift in chat, and what you show Mia
— or hide from her — shifts what she does next.

**Play it in the browser:** https://andreyglazev.itch.io/the-moderator

This is **Chapter 1** — three nights (Monday, Tuesday, Wednesday). More is planned after the jam.

## What this repository contains

The game's source code: HTML, CSS and JavaScript, no engine. `index.html` is the only entry point.
The itch.io build is a single file produced by `tools/build.py` (not included).

## What it does not contain

Art (Mia, the room, the stalker, the props), music, sound effects and Mia's voice are **not included**.
In the game they live in `assets/`, `v2/**/*.png|jpg` and the generated data files
`js/art.js`, `js/art-gaze.js`, `js/musicdata.js`, `js/sfxdata.js`, `js/sfx6.js`, `js/vox.js`,
`js/mia-voice-bank.js`, `js/mia-lines.js` and `js/mia-mumble.js`.
The game will not start from this repository on its own — please play it on itch.io.

## Privacy

Game progress is saved locally in your browser. The itch.io build sends anonymous play events
(for example "night 2 started") through [GoatCounter](https://www.goatcounter.com/) — no cookies, no personal data.
Nothing is sent when the game runs locally. See `js/stats.js`.

## AI disclosure

Development involved AI coding assistance, AI-generated character artwork and music, and an AI-generated voice for Mia's wordless mumbling (ElevenLabs).
The room and interface use Canvas and CSS rendering.

## Sound credits

- "Trubble horror tension drone" — zawert (freesound.org/s/871722)
- "Rain on windows, interior, A" — InspectorJ (freesound.org/s/346642), CC BY 4.0
- "Window break with axe, glass shatter in trailer" — kyles (freesound.org/s/452667)
- Mia's breathing / gasps — freesound.org (female vocal sounds)

## License

All rights reserved — see [LICENSE](LICENSE). The code is published only so it can be seen as part of Game Off 2026.

© 2026 Andrey Glazev
