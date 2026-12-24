# Instructions for coding agents

Hum it: Hum a few bars. An orchestra works out the rest. For any agent (Claude, Gemini, Codex or other) or person picking this up.

- Live: https://priyanshu-mishra.github.io/hum-it/
- Start by reading this file, then the newest entries in `LOG.md`.
- At every stage of work, add an entry to `LOG.md` before you commit. That file is how the next agent knows where things stand.

## Which copy is the real one

The portfolio. The code in `src/room` is written in `components/rooms/hum` of the portfolio repository and copied here by its `scripts/export-rooms.mjs`. If you change `src/room` here, make the same change there, or the next export will undo it. If that folder is not on GitHub yet, ask the owner for it. To develop this on its own instead, set `own: true` for it in the portfolio's `scripts/rooms-info.mjs` and say so in `LOG.md`.

## Commands

```bash
npm install
npm run dev      # local server
npm test         # the checks in src/room/check.mts
npm run build    # types, then a static site in dist/
```

Pushing to `main` runs the checks, builds and publishes (`.github/workflows/pages.yml`). If the checks fail, nothing is published.

## Where things are

| File | What it does |
| --- | --- |
| `src/room/Editor.tsx` | See the code. |
| `src/room/Room.tsx` | The page: React state, controls and text. |
| `src/room/audio.ts` | The sound: recordings from public/audio-kits, seated in stereo, in a synthesised hall behind a limiter. |
| `src/room/check.mts` | The checks behind `npm test`. |
| `src/room/compose.ts` | The composer: rules out of harmony textbooks, no model. |
| `src/room/files.ts` | Keeping a piece: the link, a MIDI file, a printed score and a WAV. |
| `src/room/mic.ts` | The microphone, only while it is wanted. |
| `src/room/music.ts` | Shared words: a tune, the orchestra that can play it, and note names. |
| `src/room/pitch.ts` | Hum to notes, in plain TypeScript: YIN pitch detection with parabolic interpolation, a median filter, octave repair, segmentation on pitch and loudness, a tuning correction for people who hum between the keys, then a tempo estimate and quantising. |
| `src/room/room.css` | The look. |
| `src/room/samples.ts` | Generated from the recordings in public/audio-kits (see LICENSES.md). |
| `src/room/stage.ts` | The stave is the stage: five lines come in from the left as an ordinary stave and bend into the five curved rows of an orchestra, seen from the conductor's stand. |
| `src/room/synthhum.ts` | A stand-in hummer for the check: vibrato, slides between notes, breath noise, and a chosen amount out of tune. |
| `src/room/tunes.ts` | See the code. |
| `src/main.tsx`, `src/base.css` | The thin frame around the room. |
| `src/prefs.ts` | Reduced motion and sound settings. Stands in for the portfolio's `@/lib/prefs`. |
| `src/fonts.ts` | Loads the Google Fonts linked in `index.html`. Stands in for `next/font/google`. |

## How it works

Pitch detection (the YIN method) turns the recording into notes, inside the browser. Then ordinary code does the composing: it finds the key, searches for chords with real cadences, keeps every instrument in its range, and varies and builds the tune. Claude Opus 5.6 wrote that code; no AI model runs while you use it. The players are recordings, seated in a synthesised hall.

## Rules

- Sound stays off until the visitor turns it on or presses play. Nothing leaves the browser.
- Reduced motion must keep working: a still or much calmer picture, with every control usable.
- Everything must work by touch and by keyboard as well as by mouse, and fit a 390 px wide phone.
- The site is served from `/hum-it/`, so fetch files in `public` through `import.meta.env.BASE_URL`, never from `/`.
- In GLSL, write `smoothstep(a, b, x)` with `a < b`, and never `normalize` a vector that may be zero.
- Plain British English on screen. No invented numbers, and no claims the code does not back up.
- Keep dependencies few. Ask the owner before adding one, or before adding a licence.
- A recording stays in memory, becomes notes and is then dropped. Never store or send it.
- The same tune, style and number must always give the same piece, because the links depend on it.
- `samples.ts` is shared with the One line side quest. Change both or neither.

## Not checked so far

- A real voice in a real room. The checks use a synthetic hummer with vibrato, noise and wrong tuning.
- The messages shown when a browser refuses the microphone.
- The MIDI file in a music program.
- Real phones, Safari, Firefox and screen readers. Tested in Chromium at desktop and phone sizes only.
