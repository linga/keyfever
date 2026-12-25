# Keyfever

**English** · [Deutsch](README.de.md) · [Français](README.fr.md) · [Español](README.es.md)

**A colourful typing rhythm game for the whole family.** Letters, words, numbers and punctuation fly in to the beat. Hit them at the right moment, play the melody yourself and learn touch typing along the way.

Available in German, English, French and Spanish. Runs in any modern browser and installs as an offline app (Microsoft Store via PWA).

▶ **Play:** https://linga.github.io/keyfever/

Made by Humpert Games. Keyfever is the international version of our family game *Tastenfieber*.

## Features
- **18 levels:** from the first two keys (F and J) to the final boss, followed by 5 pro levels: symbol storm, word giants, tongue twisters, speed sprint and grandmaster.
- **Finger guidance:** every lane belongs to one finger. An on-screen keyboard shows the next key and which finger to use. Before the very first level, a picture shows where the fingers rest (later via ✋ on the map).
- **Four languages:** the UI, levels, word lists, sentences, tongue twisters and numbers are all localised. The language is detected automatically and can be switched on the title screen or the map (🌐).
- **Six keyboard layouts:** German, Swiss, US, UK, French (AZERTY) and Spanish. The system layout is detected automatically where the browser allows it.
- **Accents and dead keys:** on keyboards with ´ ` ^ ¨, words like *plátano*, *prêts* or *café* appear with their accents (type ´, then a). Characters a keyboard doesn’t have are simplified automatically (é → e), and typing the accent anyway still counts as a hit.
- **Adaptive:** keys you struggle with come up more often, and the tempo adapts to how well you play.
- **Family-friendly:** several players with their own stars and high scores, an easy mode you can’t lose, a practice mode without time pressure, and a level for your own family words (names, pets, favourite food).
- **Save and load progress** as a file (bottom of the title screen), e.g. when moving to a new PC. Existing players are kept when loading.
- **No ads, no purchases, no account, no data collection.** Everything stays on the device.

## Music
The music is synthesised live in the browser (Web Audio API). There are no audio files.
- **It grows with your streak:** drums and bass always play. After 4 hits in a row the chords fill in, at 12 an arpeggio joins, at 25 a counter-melody. In turbo mode everything plays. A mistake briefly muffles the music, and the layers then build up again.
- **Song structure:** verse and chorus alternate every 8 bars, with a build-up (snare roll and riser) before each chorus.
- **A melody per level:** hit notes follow a fixed motif for each level, with its own answer in the chorus. If you play well, you play the tune.
- **Instruments per style:** chill (e-piano, marimba), pop, disco (strings), rock (distorted lead, power chords), funk (clavinet) and boss. Plus reverb and a limiter against clipping.

## Performance
- Glow effects don’t use the expensive canvas `shadowBlur`. Instead they use soft translucent outlines and glow sprites that are rendered once.
- The on-screen keyboard is cached as an image, and only the keys that are currently active get redrawn.
- Gem bodies are pre-rendered per colour, and the number of particles is capped.
- **Automatic quality:** if the frame rate stays low for a while during play, the game switches once to normal resolution (instead of up to 2× on high-DPI screens) and drops some effects.

## Running locally
Double-click `index.html` and the game runs in the browser without installation. For the offline app (service worker) the game must be served over `https://` or from `localhost`, e.g.:

```
npm install
npm start          # http://localhost:4173
```

## Tests
Automated browser tests with [Playwright](https://playwright.dev) in `tests/keyfever.spec.js` (29 tests). They cover:
- all four languages and all 18 levels on all six keyboard layouts
- playing through every level
- accents and dead keys
- music layers
- saving and loading progress
- layout at three window sizes
- offline mode and the privacy page

They run automatically on GitHub for every push and pull request (**Actions** tab). Locally (Node.js required):

```
npm install
npx playwright install chromium
npm test
```

## Files
| Path | Contents |
|---|---|
| `index.html` | the game (graphics, music, game logic) |
| `i18n.js` | all texts and word lists for the four languages |
| `manifest.webmanifest` | app description for browsers and the store |
| `sw.js` | offline cache. **Bump `VERSION` with every update** (must match the version on the title screen; a test checks this) |
| `privacy.html` | privacy policy in four languages |
| `icons/` | app icons |
| `screenshots/` | store screenshots, 1366 × 768, four per language |
| `store/icon-1024.png` | large icon for the store listing |
| `STORE-TEXTE.md` | store descriptions, features and search terms in four languages |
| `docs/VEROEFFENTLICHEN.md` | step-by-step guide for publishing in the Microsoft Store (German) |
| `tests/` | browser tests (Playwright) |
| `tools/make-icons.py` | regenerates all icons (`pip install cairocffi`) |
| `tools/screenshots.mjs` | regenerates the 16 store screenshots (`node tools/screenshots.mjs`) |
| `tools/hoerprobe.mjs` | records an audio sample of a level |

Player data is stored in the browser under the key `keyfever-v1`.

## Adding a language
1. In `i18n.js`, copy a language block (e.g. `en`) and change its code (e.g. `it`).
2. Translate all texts and word lists.
3. Add the code to `LANG_ORDER`.

Missing texts fall back to English, and a test checks that every language has every key.

## Publishing
Step-by-step guide in `docs/VEROEFFENTLICHEN.md`: GitHub Pages → Microsoft developer account → PWABuilder → Partner Center.

**This repository is the source of truth.** Always make changes here. Local copies should be clones (`git clone https://github.com/linga/keyfever`) and kept up to date with `git pull`.

## Contact
Humpert Games · humpertgames@proton.me · [Privacy policy](https://linga.github.io/keyfever/privacy.html)
