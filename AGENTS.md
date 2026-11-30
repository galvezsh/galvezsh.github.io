# AGENTS.md

The author's portfolio (Digital Void 4.0). Static, no dependencies. Talk to the author in Spanish;
code, comments and docs in English. `README.md` has the pages and the common changes.

## Architecture

The engine of DigitalVoid 3.0: components are functions `createX( context, ... ) => Node`, pages
are `{ title, description?, extraTextFiles?, render( context ) }`, data and texts live apart from
components.

```plaintext
index.html, projects/index.html, contact/index.html, 404.html   <body data-page="..."><div id="app">
css/main.css            Imports tokens, base, layout, then components/*.css (one per component)
js/main.js              Picks the page from data-page
js/core/                The engine: app (state, drawing, context), dom (createElement, createSvgElement,
                        formatText), store, i18n (translate), theme, reveal
js/components/          Reusable pieces: header, footer, logo, icon, ui, dialog, pictureViewer,
                        projectCard, projectCover, githubStats, timeline, article, articleBlocks,
                        typewriter, toast, languageMenu, kinobuDesktop, kinobuLogo, kinobuThemePicker
js/sections/            Pieces of pages: hero (+ facts), experience, featured, skills (stack + knowledge),
                        education, contactCallToAction, projectList, projectDetail
js/pages/               home, projects (list or ?id=), contact, notFound
js/services/            github.js: live GitHub data (one call for all repositories, one per project for
                        its commits, kept an hour in the browser, snapshot as fallback)
js/data/                site, profile, stack, journey (experience, education, certificates),
                        catalog (categories, statuses, techs), github (repo data), themes,
                        kinobuThemes (Kinobu's 8 themes, for its page only),
                        projects/<id>.js (+ <id>.article.js)
js/locales/<code>/      main.js (site texts) and articles/<id>.js (loaded only on that project's page)
assets/                 fonts, images/profile.webp, documents (CVs, certificates), stack logos, projects/<id>/
tools/                  check-keys.mjs (data → texts), check-locales.mjs (languages vs es)
specs/                  Specs: 001-portfolio
```

- `context` gives `translate`, `site`, `urlParameters`, `getState`/`setState`/`watchState`,
  `getTheme`, `showToast`, `addCleanup` and `resetPreferences`. A page's
  `extraTextFiles( urlParameters )` names extra language files to load (a project's article).
- The projects list builds every card once and only reorders/hides them when filtering.
- Dialogs use the native `<dialog>`; the picture viewer is built on it.

## Rules

- **No dependencies, no build step, nothing from a CDN**: icons in `js/components/icon.js`
  (Simple Icons brands), the font in `assets/fonts/`, pictures in WebP.
- **JavaScript**: `'use strict'`, camelCase, JSDoc on every function (`@param {type} name - text`).
  Markup only with `createElement()`/`createSvgElement()`; never `innerHTML`.
- **Code must read easily for a person** (the author edits it by hand; style of their 2.x):
  - Descriptive names, never one letter: `translate`, `context`, `project`, `firstProject`/
    `secondProject`, `pictureIndex`. Functions start with a verb: `createX`, `openX`, `formatX`,
    `getX`, `readX`, `writeX`; booleans read as questions: `isWorking`, `hasSeveralPictures`.
  - Spaces inside parentheses and brackets: `createElement( 'p', null, text )`, `if ( isOpen ) {`,
    `[ first, second ]`, `${ value }`.
  - No big nested trees: build each piece in a named constant, then put them together.
  - Blank lines between groups of lines that go together, with a short comment over each group.
  - One function, one job; long sections are split into small named functions in the same file.
  - Braces on every `if`/`for`, even with one line.
- **Texts** only in `js/locales/`, in Spanish (`es`, the reference and the fallback for missing
  strings) and English (`en`, shown to visitors whose browser asks for neither). Every new text
  goes into both (`node tools/check-locales.mjs`); another language is a folder with the same
  files plus a line in `js/core/i18n.js`. Pictures with text inside (diagrams) have one file per
  language: `name.es.svg`, `name.en.svg`, referenced as `name.{lang}.svg`.
- **Colours** only through the variables of `css/tokens.css` (palette in `js/data/themes.js`).
  Check new UI in dark and light, at 390 px wide (no horizontal scroll) and with reduced motion.
- Absolute paths (`/css/...`, `/assets/...`): the site is served from its root.
- GitHub: the visitor's browser reads public data from `api.github.com` through
  `js/services/github.js` only (no token, ever: the data is public). Components never call GitHub
  themselves; they read `getRepositoryData` and redraw on `onGithubDataChange`. The snapshot in
  `js/data/github.js` covers the time before the answer and any failure. The only other outside
  request is the YouTube video of the Homelab guide.

## Documentation

`GUIDE.md` explains to people how the site works inside. When the engine, the context, the folders
or a special piece changes, update it in the same change (and `README.md` when the pages or the
common changes do). One language only (English), to keep a single copy up to date.

## Checking a change

```bash
python3 -m http.server 8000              # http://localhost:8000
node --input-type=module --check < js/path/to/file.js
node tools/check-keys.mjs                # every text named by the data exists
node tools/check-locales.mjs             # every language has every text
```

Screenshots: Firefox snap headless, profile under `~/snap/firefox/common/` with
`user_pref("ui.prefersReducedMotion", 1);` in its `user.js`. The screenshot is taken at the `load`
event, before the engine has rendered: serve pages through a test server that holds `load`
(a slow image) or the page comes out blank. Add `?mode=light|dark` to pick the look.

## Git

`stable` is published by GitHub Pages and holds `CNAME` (the custom domain): never delete it.
Work goes into `dev` (or a version branch such as `v4.0`) and `dev` is merged into `stable` to
publish. The author commits (GPG-signed) and pushes themselves: do not commit or push unless asked.
