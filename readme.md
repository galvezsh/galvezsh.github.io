# 🌐 DigitalVoid

**DigitalVoid** is my personal website ([galvezsh.github.io](https://galvezsh.github.io)): who I am,
my experience and projects, and personal documents. It is built entirely with **HTML**, **CSS** and
**vanilla JavaScript** modules, with a small rendering engine of its own and a component-oriented
architecture: no framework, no npm, no build step and nothing loaded from other sites.

> **Version 3.0** rebuilds the engine of 2.x and keeps its look and its pages. The code as it was
> written for 2.x stays in the `v2.0` branch; `v3.0` is the rebuilt one. See the
> [changelog](CHANGELOG.md).

---

## ⚙️ How it works

Each page has its own folder with a minimal `index.html` (clean URLs such as `/home/`, `/about/`,
`/documents/homelab/`). Every `index.html` is the same: it loads `css/main.css` and `js/main.js`, and
its `<body data-page="...">` says which page to draw in `<div id="app">`.

1. **`js/main.js`** picks the page and starts the engine.
2. **The engine** (`js/core/app.js`) keeps three things in the browser (`localStorage`): the language,
   the light/dark mode and whether this is the first visit ("Welcome to the void").
3. **The page** (`js/pages/`) is a list of blocks built by **components** (`js/components/`), each a
   function that returns DOM elements made with `h()`.

- **No `innerHTML` anywhere.** `h()` (`js/core/dom.js`) creates the elements and always adds text as
  text, so nothing written in a text file can inject HTML or scripts.
- **Changing the language** draws the page again without reloading; **changing the mode** only
  switches `data-scheme` on `<html>`, and every colour follows the variables of `css/tokens.css`.
- **Language and mode come from the browser** on the first visit (Spanish or English, the system's
  light or dark), and are remembered once chosen. `?lang=en&mode=light` in the address picks them too.

## 📁 Project structure

```plaintext
galvezsh.github.io/
├── index.html                 # Redirects to /home/
├── 404.html                   # GitHub Pages serves it for any missing path
├── home/, about/, documents/  # One folder per page, each with its index.html
│   └── documents/homelab/, documents/kinobu/
├── css/
│   ├── main.css               # Imports the rest, in order
│   ├── tokens.css             # The colours (dark and light)
│   ├── base.css               # Font, typography, buttons, containers, pills
│   ├── components.css         # Header, void, toasts, modal, timeline, footer
│   └── pages.css              # Home, documents and 404
├── js/
│   ├── main.js                # Entry point
│   ├── core/                  # The engine: app, dom (h, rich, paragraphs), store, i18n, theme
│   ├── components/            # header, footer, icon, toast, modal, void, timeline, stack,
│   │                          # shelf, project, documentView, ui (heading, pills)
│   ├── pages/                 # home, about, documents, document, notFound and the shared layout
│   ├── data/                  # site, home, about, documents and docs/<id>.js (the documents)
│   └── locales/               # es.js, en.js (English is the fallback for missing texts)
├── tools/check-locales.mjs    # Checks that every language has every text
├── assets/fonts/              # Onest (SIL OFL 1.1)
└── resources/                 # Images (WebP) and documents (PDF)
```

## 🌍 Languages

Texts live in `js/locales/` as nested objects (`home.experience.title`). They never contain HTML,
only a tiny markup that `rich()` turns into elements: `**bold**`, `*italic*`, `` `code` `` and
`[text](url)`. A list of strings is several paragraphs; a list inside a list is a bullet list.

Lists (experience, stack, certifications, documents...) are in `js/data/` with an id each; their
texts are under the same id in every language. Adding a language is a new file in `js/locales/` and
a line in `js/core/i18n.js`.

## 📄 Documents

A document is data, not HTML: `js/data/docs/<id>.js` lists its sections (with an id for the index),
and each section its blocks: `{ text }`, `{ image, alt }` or `{ video }` (YouTube, embedded from
youtube-nocookie.com). One component, `documentView`, draws the title, the index and the article.
To add one: its data file, its texts in `docs.<id>`, a line in `js/data/documents.js` and a folder
with a copy of an `index.html` whose `<body>` says `data-page="document" data-doc="<id>"`.

## 🛠️ Working on it

Developed on **Linux** (Ubuntu with [Kinobu](/documents/kinobu/)) and checked in **Firefox**.

```bash
python3 -m http.server 8000        # from the repository's root: http://localhost:8000/home/
node tools/check-locales.mjs       # every language has every text
node --check js/path/to/file.js    # syntax of a module
```

The site uses absolute paths (`/css/...`), so it has to be served from the repository's root, as
GitHub Pages does. Visual checks are headless Firefox screenshots (see `agents.md`).

## 📜 License

This project is released under the **MIT License** (`license.md`). The Onest font is under the SIL
Open Font License 1.1 (`assets/fonts/OFL.txt`); the brand logos come from
[Simple Icons](https://simpleicons.org) (CC0).
