# How Digital Void works inside

[← Back to the README](README.md)

This guide explains, step by step, what happens from the moment someone types the website's address
until they see it on screen, and how everything is organised so it can be changed without fear. You
do not need to have read the code first: every idea is explained from scratch, and then you are told
where to find it.

## Contents

1. [The idea in a few words](#1-the-idea-in-a-few-words)
2. [The journey of a visit](#2-the-journey-of-a-visit)
3. [The folders](#3-the-folders)
4. [The empty HTML skeleton](#4-the-empty-html-skeleton)
5. [The engine (`js/core/`)](#5-the-engine-jscore)
6. [Components, sections and pages](#6-components-sections-and-pages)
7. [Data and texts, always apart](#7-data-and-texts-always-apart)
8. [The styles (CSS)](#8-the-styles-css)
9. [The special pieces](#9-the-special-pieces)
10. [Security and performance](#10-security-and-performance)
11. [How to check that everything works](#11-how-to-check-that-everything-works)
12. [Full example: adding a project](#12-full-example-adding-a-project)

---

## 1. The idea in a few words

Most modern websites use a framework (React, Angular, Vue…) that is downloaded, compiled and then
generates the page. Digital Void does the same **without any of that**: a small handmade engine,
written in the JavaScript the browser already understands, builds the page inside an empty HTML.

- **No dependencies**: no `npm install`, no libraries, no CDN. Everything the website needs is in the
  repository: the font, the icons (drawn in the code) and the pictures.
- **No build step**: what is in the repository is exactly what is served. You edit a file, reload
  the browser and see the change.
- **Built from components**: each piece of the page (the header, a project card, the timeline…) is a
  function that returns elements. It is written once and reused wherever it is needed.
- **Data and texts apart**: the functions do not contain a single text or piece of data. The texts are
  in one file per language and the data (projects, experience, stack…) in `js/data/`.

---

## 2. The journey of a visit

This is what happens, in order, when someone opens `/projects/?id=omve`:

```text
 Browser                            Server (GitHub Pages)
    │  asks for /projects/?id=omve ─────►  sends projects/index.html (empty skeleton)
    │
    ├─ reads the <head>: asks for css/main.css and js/main.js
    │     └─ meanwhile the <body> is invisible (so nothing flickers)
    │
    ├─ js/main.js looks at <body data-page="projects"> → picks the "projects" page
    │
    ├─ new App(...)  ── the engine starts:
    │     1. reads the saved preferences (language, mode) from the browser
    │     2. applies the colours: writes the CSS variables on <html>
    │     3. asks the page which extra texts it needs → "articles/omve"
    │     4. downloads the language's texts (main.js + articles/omve.js)
    │     5. the page builds its elements with createElement(...)
    │     6. puts them inside <div id="app">
    │     7. sets the document's title and description
    │     8. prepares the animations on scroll
    │     9. marks <html data-ready> → the CSS makes the <body> visible
    │
    └─ the visitor sees the page. If they change the language, steps 3 to 8 run
       again (without reloading). If they switch light/dark mode, only step 2.
```

Everything on screen is created by JavaScript. That is why the HTML can be so short.

---

## 3. The folders

```text
index.html, projects/index.html,      The HTML skeletons: one per address
contact/index.html, 404.html
css/                                  The styles
  main.css                            Imports all the others, in order
  tokens.css                          Colours and measurements (variables)
  base.css, layout.css                Font, typography, containers, grids
  components/*.css                    One file per component
js/
  main.js                             The entry point: picks the page and starts the engine
  core/                               The engine (section 5)
  components/                         Reusable pieces: header, cards, icons…
  sections/                           Pieces of pages: introduction, experience, filters…
  pages/                              The pages: which sections they have and in what order
  services/                           Talking to other sites: the live GitHub data (section 9)
  data/                               The data: profile, projects, stack, experience…
  locales/es/, locales/en/            The texts of each language
assets/                               Font, photo, PDFs, stack logos, project pictures
tools/                                Checks run with Node
specs/                                What was agreed (specification and tasks)
```

---

## 4. The empty HTML skeleton

Each address of the website has its own `index.html`, and the four of them are almost identical.
This is the home page's, in full:

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Alberto Gálvez · Digital Void</title>
    <meta name="description" content="Portfolio de Alberto Gálvez…">
    <meta name="theme-color" content="#0A0A0A">
    <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
    <link rel="preload" href="/assets/fonts/onest-latin.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="stylesheet" href="/css/main.css">
    <script type="module" src="/js/main.js"></script>
    <noscript><style>html:not([data-ready]) body { opacity: 1; }</style></noscript>
</head>
<body data-page="home">
    <div id="app"></div>
    <noscript>…a notice for browsers without JavaScript…</noscript>
</body>
</html>
```

The important pieces:

| Piece | What it is for |
|---|---|
| `<body data-page="home">` | Says which page to draw. It is the **only** thing that changes between the HTML files (apart from the title) |
| `<div id="app"></div>` | The empty space where the engine puts the whole page |
| `<script type="module">` | Loads `js/main.js` as a module: it can use `import` and runs once the HTML has been read |
| The font's `rel="preload"` | Starts downloading the font as early as possible, so the text does not change font when it appears |
| `<noscript>` | If the browser has no JavaScript, shows a notice and makes the page visible |

**Why does the `<body>` start invisible?** In `css/base.css`:

```css
html:not([data-ready]) body { opacity: 0; animation: show-anyway 0s 3s forwards; }
```

While the engine has not finished, the page is transparent. That way you never see a moment with
the wrong colours or without texts. When the engine is done, it sets `data-ready` on `<html>` and
the page fades in. If something failed, it is shown anyway after 3 seconds.

**Why is there one `index.html` per address?** Because GitHub Pages serves files as they are: for
`/projects/` to exist there must be a `projects/index.html`. A project's page does not need its own
HTML: it is the same `/projects/` page with `?id=omve` in the address.

**`404.html`**: GitHub Pages serves it for any address that does not exist; it draws the "Nothing
here" page.

---

## 5. The engine (`js/core/`)

Six small files. Each one does a single job.

### 5.1 `main.js`: the entry point

```js
const pages = {
    home: homePage,
    projects: projectsPage,
    contact: contactPage,
    notFound: notFoundPage
};

const pageName = document.body.dataset.page;

new App( {
    rootElement: document.getElementById( 'app' ),
    page: pages[ pageName ] ?? notFoundPage
} );
```

It reads the HTML's `data-page`, finds that page and starts the engine with it.

### 5.2 `dom.js`: how elements are created

It is the only way the website creates HTML. Instead of writing HTML as text, a function is called:

```js
createElement( 'a', { class: 'button', href: '/projects/' }, 'See projects' )
// creates:  <a class="button" href="/projects/">See projects</a>
```

- The first argument is the tag; the second, the attributes; the rest, what goes inside (other
  elements, texts or lists of them).
- `onClick: function` adds an event; `class` accepts a list (`[ 'chip', isActive && 'chip--active' ]`)
  and skips empty values, which makes it easy to add a class only when something is true.
- `createSvgElement` does the same for SVG drawings (icons and logos).

**`formatText`** turns a tiny markup in the texts into elements:

| In the text | Becomes |
|---|---|
| `**bold**` | `<strong>` |
| `*italic*` | `<em>` |
| `` `code` `` | `<code>` |
| `[text](https://…)` | a link (external ones open in a new tab) |

So texts can have a little formatting without anyone being able to slip in HTML (section 10).

### 5.3 `store.js`: the preferences that are remembered

A "store" is an object that keeps the website's state and announces when it changes. Here it keeps
four things: `language`, `mode` (system, light or dark), `theme` and `scheme` (the scheme actually
shown).

```js
store.getState()                      // { language: 'es', mode: 'system', … }
store.setState( { mode: 'dark' } )    // changes it and tells whoever is listening
store.subscribe( ( state, changedKeys ) => { … } )   // listen to the changes
```

The keys `language`, `mode` and `theme` are saved in the browser's `localStorage` (they are not
cookies and they never leave the browser). The "Reset" button in the footer deletes them.

### 5.4 `i18n.js`: the languages

"i18n" is the usual short form of *internationalization*. This file:

1. **Detects the language** of the browser. If it is Spanish, the website is shown in Spanish; if
   it is any other, in English.
2. **Downloads the texts** only of the language in use, and each file only once (dynamic
   `import()`).
3. **Downloads the articles only where they are needed**: a project's long article is in its own
   file (`locales/es/articles/omve.js`) and is only loaded on that project's page. The page asks for
   it with `extraTextFiles`.
4. **Creates the `translate` function**, the one every component uses:

```js
translate( 'home.hero.name' )                         // "Alberto Gálvez"
translate( 'footer.by', { year: 2026, author: … } )   // fills in {year} and {author}
translate.languageCode                                // "es"
translate.exists( 'home.experience.items.e5.place' )  // true or false
```

If an English text is missing, the Spanish one is shown; if it exists in neither, the key itself is
shown and a warning appears in the browser's console.

### 5.5 `theme.js`: the colours

The website's whole palette is **seven colours** per mode (background, surface, titles, text,
secondary text, accent and secondary), defined in `js/data/themes.js`. `applyTheme` writes them as
CSS variables on `<html>`:

```text
<html style="--bg: #0A0A0A; --surface: #16161D; --accent: #7878C8; …">
```

All the CSS uses those variables (`color: var(--accent)`), so **switching between light and dark
mode only rewrites seven variables**: the browser repaints the colours without building the page
again. It also works out `--on-accent` (white or black text, whichever reads better on the accent)
and the colour of the browser's bar on phones.

### 5.6 `reveal.js`: the animations on scroll

Elements with the `reveal` class start slightly lower and transparent. An `IntersectionObserver` (a
browser tool that announces when something enters the screen) gives them `is-visible` the first
time they appear, and the CSS does the animation. If the visitor has "reduce motion" turned on in
their system, everything simply appears.

### 5.7 `app.js`: the engine that ties everything together

The `App` class starts with the page and follows the journey of section 2. The most important thing
is the **context**: an object every component receives, with everything it may need:

| In the context | What it is |
|---|---|
| `translate` | The texts function |
| `site` | The website's data (`js/data/site.js`): name, links, version |
| `urlParameters` | The address's parameters (`?id=omve`, `?category=web`…) |
| `getState()` / `setState( changes )` | Read and change the preferences |
| `watchState( function )` | Run something now and whenever they change (used by the mode button) |
| `getTheme()` | The current theme |
| `showToast( message )` | Shows a short notice at the bottom right ("Email address copied") |
| `addCleanup( function )` | Something to undo when the page is drawn again (a timer…) |
| `resetPreferences()` | Deletes the preferences and reloads |

**Drawing again without reloading**: when the language changes, `render()` downloads the new texts,
runs the cleanup functions of the previous drawing (so no timers are left running) and replaces
everything inside `#app`. If someone changes the language twice very quickly, only the last one is
drawn (`renderCount`).

The address can choose too: `?lang=en` and `?mode=light` force the language or the mode.

---

## 6. Components, sections and pages

There are three levels, from smallest to largest. All three are simply **functions that return
elements**.

### Components (`js/components/`)

Pieces used in many places. For example, the card (`ui.js`):

```js
export function createCard( { icon, title, subtitle, text, footer } ) {
    return createElement( 'article', { class: 'card reveal' },
        createElement( 'span', { class: 'card__icon' }, createIcon( icon, { size: 22 } ) ),
        createElement( 'h3', { class: 'card__title' }, title ),
        subtitle && createElement( 'p', { class: 'card__subtitle' }, subtitle ),
        createElement( 'div', { class: 'card__text' }, createParagraphs( text ) ),
        footer && createElement( 'div', { class: 'card__footer' }, footer )
    );
}
```

`subtitle && …` means "only if there is a subtitle": if there is none, the value is empty and
`createElement` ignores it.

| Component | What it is |
|---|---|
| `header.js`, `footer.js` | The top bar (with the phone menu and the mode button) and the footer |
| `ui.js` | Button, section with heading, card, paragraphs, chips and dates |
| `icon.js`, `logo.js` | The icons (drawn in SVG) and Digital Void's logo |
| `projectCard.js`, `projectCover.js` | A project's card and its cover |
| `githubStats.js` | The GitHub data: the card's line and the project page's panel |
| `article.js` | A project's article with its index |
| `articleBlocks.js` | The richer article blocks: cards, checklists, a notice, a code box with a copy button, commands and release timelines |
| `kinobuThemePicker.js` | The theme playground of Kinobu's page |
| `timeline.js` | The timeline (experience, education, versions) |
| `dialog.js`, `pictureViewer.js` | Windows (confirmation) and the picture viewer |
| `typewriter.js` | The text that types itself on the home page |
| `languageMenu.js`, `toast.js` | The language menu and the short notices |
| `kinobuDesktop.js`, `kinobuLogo.js` | Kinobu's drawn cover |

### Sections (`js/sections/`)

Large pieces of a page: `hero.js` (the introduction), `experience.js`, `featured.js`, `skills.js`,
`education.js`, `contactCallToAction.js`, `projectList.js` (the list with filters) and
`projectDetail.js` (a project's page). They use components and data.

### Pages (`js/pages/`)

A page is an object with its title and a `render` function that puts the sections together. The
home page's:

```js
const SECTIONS = [
    createHeroSection,
    createExperienceSection,
    createFeaturedSection,
    createSkillsSection,
    createEducationSection,
    createContactCallToAction
];
```

To reorder the home page, or remove a section, you only change this list.

---

## 7. Data and texts, always apart

No function contains a text or a piece of data. That way the website can be translated without
touching code, and the content changed without touching components.

**The data** (`js/data/`) says *what there is*: which projects, with which technologies, which dates,
which pictures. For example, part of `js/data/projects/omve.js`:

```js
export default {
    id: 'omve',
    categories: [ 'scripts', 'systems' ],
    techs: [ 'bash', 'python', 'php', 'yaml', 'openmediavault', 'zfs', 'docker', 'kvm' ],
    status: 'active',
    featured: 2,
    start: '2026-11',
    end: null,
    repository: { name: 'galvezsh/OMVE', private: true },
    cover: { image: '/assets/projects/omve/cover.webp' },
    …
};
```

**The texts** (`js/locales/<language>/`) say *how it is told*, in each language, with the same
structure in all of them:

```js
// js/locales/es/main.js                          // js/locales/en/main.js
projects: { items: { omve: {                      projects: { items: { omve: {
    name: "OMVE",                                     name: "OMVE",
    tagline: "Convierte una instalación…",            tagline: "Turns a clean OpenMediaVault…",
```

Both are joined by the **id**: the project `omve` looks for its texts in `projects.items.omve`.

| Data file | What it keeps |
|---|---|
| `site.js` | Website name, version, author, links, menu and social networks |
| `profile.js` | Photo, whether you are working, contacts, CVs, quick facts, knowledge, strengths, soft skills |
| `journey.js` | Experience (with companies), other jobs, education and certificates (with their PDFs) |
| `stack.js` | The stack's groups and their technologies with logos |
| `catalog.js` | The categories, statuses and technologies projects can use (and the filters show) |
| `projects/*.js` | One file per project; `index.js` gathers and orders them |
| `github.js` | A snapshot of each repository's GitHub numbers, shown until the live data arrives (section 9) |
| `themes.js` | The colour palette |

---

## 8. The styles (CSS)

`css/main.css` imports everything in this order, because the later files can refine the earlier ones:

1. **`tokens.css`**: the variables. The seven colours (which `theme.js` overwrites) and others worked
   out from them with `color-mix`, such as the background glow or the borders. Also the
   measurements: radii, widths, the header's height.
2. **`base.css`**: the Onest font (served from `assets/fonts/`), typography, links, the violet glow
   at the top of the page and the appearance animations.
3. **`layout.css`**: the central container, the sections, the grids.
4. **`components/*.css`**: one file per component, with class names in the form
   `block__part--variant` (for example `project-card__title` or `chip--active`), so it is clear where
   each class comes from.

Details worth knowing:

- **Light and dark mode** are not two stylesheets: they are the same rules with other values in the
  variables.
- **Transitions only after the first drawing**: `app.js` sets `data-animate` on `<html>` right after
  showing the page, so the colours do not "animate" while loading.
- **Reduced motion**: if the visitor asks for it, all animations are switched off.
- **Kinobu's cover** uses *container queries* (`cqw`): its font size depends on the card's width,
  so the drawn desktop looks the same on a small card and on the project page.
- **Phones**: everything is checked at 390 px wide, with no horizontal scroll.

---

## 9. The special pieces

### The project filters (`sections/projectList.js`)

- The cards are built **only once**. Filtering creates nothing new: it only chooses which ones are
  shown and in what order.
- The filters are kept in the address (`?category=web&tech=kotlin&sort=name`) with
  `history.replaceState`, without reloading. That is why a filtered list can be shared as a link.
- The selects show how many projects each option has, and only the options that have some.
- The search box looks in the name, the short description and the technologies, in the visitor's
  language.

### A project's page (`sections/projectDetail.js`)

A main column (summary, pictures, article, version history) and a side column (GitHub,
technologies and the article's index), which stays in place while scrolling on a computer. The
blocks a project does not have (no pictures, no article…) simply do not appear.

### The articles (`components/article.js`)

The structure (sections, subsections, which block goes where) is in the project's data; the texts in
`locales/<language>/articles/<id>.js`. Each block is a text, a picture or a video, or one of the
richer blocks of `articleBlocks.js`: cards (`{ cards }`), a checklist, a notice (`{ callout }`), a
code box with a copy button, a list of commands and release timelines side by side. If a picture's
path contains `{lang}`, it is replaced with the language: that is how diagrams with text inside have
one version per language (`diagram-raid10.es.svg`, `diagram-raid10.en.svg`).

Kinobu's article uses all of them: it is Kinobu's own website inside the portfolio.

### Kinobu's theme playground (`components/kinobuThemePicker.js`)

In the *Customisation* section of Kinobu's page there is a button per Kinobu theme
(`js/data/kinobuThemes.js`) and the drawn desktop. Picking a theme writes its seven colours as CSS
variables **on that area only**, not on `<html>`, so only that area changes; the colours derived
from them (borders, glow…) are worked out again for the area in `article-blocks.css`. It follows the
page's light or dark mode (through `watchState`) and the choice is not saved.

### The picture viewer and the windows (`dialog.js`, `pictureViewer.js`)

They use the browser's own `<dialog>`, which already solves the hard parts: it keeps the keyboard
focus inside the window, closes with Escape and gives the focus back where it was. The viewer adds
previous/next (also with the arrow keys) and a counter.

### The terminal that types itself (`components/typewriter.js`)

It types the beginning of the sentence letter by letter, then one ending; it waits, deletes the
ending and types the next, for ever. The timings are constants at the top of the file
(`TYPING_DELAY`, `PAUSE_AFTER_SENTENCE`…). The timer is registered with `addCleanup`, so it stops if
the page is drawn again (when the language changes). With "reduce motion", the sentence appears
complete and still.

### The GitHub data (`services/github.js` and `components/githubStats.js`)

The numbers of each project (stars, forks, language, last update and commits) come **live from
GitHub**, asked by the visitor's own browser to GitHub's public API. No password or token is
involved: the data is public, and a token must never be put in a website, where anyone could read it.

- **One call brings every repository** of the account (`/users/galvezsh/repos`): the projects list
  and the home page make it, and all the cards get their numbers at once.
- **One more call counts the commits** of a single repository, on its project page. GitHub does
  not give that number directly: asking for one commit per page, the link to the last page says how
  many pages, that is, how many commits there are.
- **Everything is kept in the browser for an hour** (`localStorage`). Moving around the site, or
  coming back soon, does not call GitHub again. GitHub allows 60 calls per hour to each visitor,
  and a visit uses two or three at most.
- **Until the answer arrives, or if GitHub cannot be reached**, the snapshot in
  `js/data/github.js` is shown, so the numbers are never missing. It is worth refreshing it now and
  then.
- **The components redraw themselves**: the card's line and the project page's panel listen with
  `onGithubDataChange` and update in place when fresher numbers arrive; nothing else is drawn again.

Private repositories only show "Private".

---

## 10. Security and performance

- **Never `innerHTML`**: everything is created with `createElement` and texts always go in as text.
  Even if a text contained `<script>`, it would be shown written out, never run.
- **Almost nothing from other sites**: no Google fonts, no icon library, no analytics. The
  exceptions are the projects' GitHub numbers (the browser asks `api.github.com`, so GitHub sees the
  visitor's address, as with any link to GitHub) and the YouTube video in the home server guide,
  loaded from `youtube-nocookie.com` (it sets no cookies until it is played).
- **No cookies**: the preferences (and, for an hour, the GitHub numbers) are in the browser's
  `localStorage` and never leave it. The footer's *Reset* button deletes both.
- **Only what is needed is downloaded**: the texts of one language, the articles only on their page
  and the pictures when they are about to enter the screen (`loading="lazy"`).
- **Approximate weights** (uncompressed): all the JavaScript, about 180 KB in 51 files; the CSS,
  about 55 KB; the Spanish texts, 21 KB; the font, 62 KB; the photo, 26 KB. GitHub Pages serves them
  compressed, so they arrive considerably lighter.

---

## 11. How to check that everything works

```bash
python3 -m http.server 8000             # start the website: http://localhost:8000
node tools/check-keys.mjs               # do all the texts the data asks for exist?
node tools/check-locales.mjs            # does English have every Spanish text?
node --input-type=module --check < js/path/to/file.js   # is this file correctly written?
```

- Open the browser's console (F12): if a text is missing or something fails, it shows up there.
- Try light and dark mode, both languages (`?lang=en`) and a narrow window (like a phone).

---

## 12. Full example: adding a project

Say there is a new project called "My app", with the id `myapp`.

1. **Data**: copy `js/data/projects/rickandmortydb.js` as `js/data/projects/myapp.js` and change the
   `id`, categories, technologies, dates, repository and pictures. If it uses a technology that is
   not in `js/data/catalog.js`, add it there.
2. **Register it**: in `js/data/projects/index.js`, add `import myapp from './myapp.js';` and put it
   in the `allProjects` list.
3. **Texts**: in `js/locales/es/main.js` and `js/locales/en/main.js`, inside `projects.items`, add
   `myapp: { name, tagline, summary }`.
4. **Article (optional)**: if it has an article, its structure goes in the data file (`article:
   [ … ]`) and its texts in `js/locales/es/articles/myapp.js` and in `en/`.
5. **Pictures**: in `assets/projects/myapp/`, preferably in WebP.
6. **Check**: `node tools/check-keys.mjs` and `node tools/check-locales.mjs`, and open
   `/projects/?id=myapp`.

No component and no HTML needs to be touched: the card, the filters, the project page and the
project count all appear on their own.
