# Hum it

Hum a few bars and an orchestra works out the rest. It writes down the notes it heard, lets you correct them, then arranges them for seven players in one of five styles.

**[Open it in your browser](https://priyanshu-mishra.github.io/hum-it/)**

![Hum it](docs/screenshot.jpg)

## How to use it

- Press the button and hum for a few seconds. No microphone? Play the notes on the keyboard, or start from one of three openings.
- Fix any note it misheard.
- Choose a style and listen. Change the style and the same tune is arranged again.
- Keep it as a link, a MIDI file, a printed score or a WAV.

## How it works

Pitch detection (the YIN method) turns the recording into notes, inside the browser. Then ordinary code does the composing: it finds the key, searches for chords with real cadences, keeps every instrument in its range, and varies and builds the tune. Claude Opus 5.6 wrote that code; no AI model runs while you use it. The players are recordings, seated in a synthesised hall.

## Run it

```bash
npm install
npm run dev
```

`npm run build` makes a static site in `dist`, and `npm test` runs the checks in `src/room/check.mts`.

## Where things are

Everything specific to it is in `src/room`. The page around it (`src/main.tsx`, `src/base.css`) is a thin frame. [AGENTS.md](AGENTS.md) maps the files and gives the rules for changing them, and [LOG.md](LOG.md) records what changed and when.

Every push to `main` runs the checks, builds the site and publishes it to GitHub Pages.

## Credits

- Recordings from VSCO 2 Community Edition and the Versilian Community Sample Library, both released under CC0 by Versilian Studios. `public/audio-kits/LICENSES.md` lists the source of every file.
- Pitch detection after de Cheveigné and Kawahara, “YIN, a fundamental frequency estimator for speech and music” (2002).
- Set in Bodoni Moda, loaded from Google Fonts.
- I built this with AI coding tools as a side quest for my portfolio, [priyanshu-mishra](https://github.com/priyanshu-mishra).
