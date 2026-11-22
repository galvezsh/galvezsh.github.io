# AGENTS.md

DigitalVoid, my personal website (`readme.md` explains how it works). Talk to me in Spanish; code,
comments and docs in English.

## Code style
- Javascript strict mode (`'use strict'` at the top of every file)
- Use always CamelCase, no snake_case
- Always comment code in JSDoc format

## Rules
- **No dependencies and no build step**: plain HTML, CSS and ES modules. Nothing loaded from other
  sites: icons are drawn in `js/components/icon.js` (brand logos from Simple Icons, CC0), the font
  is in `assets/fonts/`.
- **Never `innerHTML`**: build every element with `h()` / `s()` from `js/core/dom.js`. Texts with
  markup go through `rich()` or `paragraphs()`.
- **Texts only in `js/locales/`**, in Spanish and English (`en.js` is the reference and the
  fallback), never HTML inside them: `**bold**`, `*italic*`, `` `code` ``, `[text](url)`, lists for
  paragraphs. Run `node tools/check-locales.mjs` after any change.
- **Data in `js/data/`**: links, lists, technologies, documents. Pages and components only draw.
- **Colours only through `css/tokens.css`**; check every change in dark and light.
- **Images in WebP** (`resources/images/`), with `alt` texts in the locales.
- Layout must work at 390 px wide, and with reduced motion.

## Checking a change (Linux and Firefox)

```bash
python3 -m http.server 8000          # from the repository's root, then http://localhost:8000/home/
node tools/check-locales.mjs         # every language has every text
node --check js/path/to/file.js      # syntax of a module
```

Screenshots with headless Firefox (the snap only reads profiles under `~/snap/firefox/common/`):

```bash
mkdir -p ~/snap/firefox/common/shots/profile
firefox --headless --no-remote --profile ~/snap/firefox/common/shots/profile \
  --window-size=1366,3000 --screenshot ~/snap/firefox/common/shots/home.png \
  "http://localhost:8000/home/?lang=es&mode=dark"
```

`?lang=` and `?mode=` pick the language and the mode. The first visit shows "Welcome to the void"
for three seconds; a profile that has visited once does not.

## Branches and git

`dev` is where work happens, `stable` is what is known to work, `v2.0` keeps 2.x as it was written
and `v3.0` is the rebuilt site. I commit (signed) and push myself: do not commit or push unless I
ask.
