# Changelog

The changes to DigitalVoid. The versions before 3.0 are described on the site itself, in the
Digital Void project's version history (`/projects/?id=digitalvoid`).

## [4.0.0] — 2026-11-30

A new interface and a new purpose: the personal website becomes a portfolio. The 3.0 engine stays,
rewritten so a person can read it. 3.0 stays in the `v3.0` branch.

### Added

- **Projects**: a page with every project, a search box and filters by category, technology and
  status, kept in the address so a filtered list can be shared. Each project has its own page:
  summary, GitHub data, technologies, pictures, its article and, for this website, the version
  history. Projects: Kinobu, OMVE, Digital Void, the home server guide, Rick and Morty DB,
  Notifier, HTW10 and Clean11.
- **Kinobu's page is Kinobu's website**: why it exists, its name, its origin, what you get, its
  apps, installation, its releases and Orkestr OS's, and a section to try Kinobu's eight themes on
  the drawn desktop (only that section changes colour).
- **Home page** in order of importance: introduction with quick facts and a terminal that types
  itself, work experience with companies, featured projects, stack and knowledge, education and
  certifications.
- **Contact page**: email with a copy button, profiles, CVs, what I am open to, strengths and soft
  skills.
- **Live GitHub data**: stars, forks, language, last update and commits read from GitHub by the
  visitor's browser (one call for every repository, one per project, kept an hour), with a saved
  snapshot when GitHub cannot be reached.
- **English** next to Spanish, with a language menu; each project's article is downloaded only on
  its page.
- **Picture viewer** and native dialogs; drawn covers for projects without pictures.
- `GUIDE.md`: how the website works inside.

### Changed

- **The whole interface**: new header, footer, cards, timelines and colours over the Void palette.
- **The home server guide**, rewritten shorter and plainer, with its own diagrams instead of
  third-party pictures.
- **The code**: descriptive names, small functions and blocks, in the style of 2.x.

### Removed

- The *About* page (its version history moved to the Digital Void project) and the *Documents*
  page (its documents became projects). Their old addresses are not redirected (the author's
  choice); the PDFs moved from `resources/documents/` to `assets/documents/`.

## [3.0.0] — 2026-11-22

The site rebuilt on a new engine, with the same look and the same pages. 2.x stays in the `v2.0`
branch as it was written.

### Changed

- **A new engine** (`js/core/`): the page is drawn by components that create real DOM elements with
  `h()`, instead of HTML strings put in with `innerHTML`. Texts are always added as text, so they
  can never inject HTML or scripts (security).
- **Preferences in the browser, not in cookies**: the language, the mode and the first visit are
  saved in `localStorage`. Changing the language or the mode no longer reloads the page.
- **Language and mode from the browser** on the first visit; the mode can follow the system's light
  or dark setting. `?lang=` and `?mode=` in the address choose them.
- **Texts without HTML**: the old flat keys (`startLaboralExperience_6_Content`) are nested objects
  (`home.experience.items.e6.content`) with a small safe markup; lists and links moved to `js/data/`.
  Missing texts fall back to English, and each language is downloaded only when it is used.
- **Documents as data**: the documents are now data files (`js/data/docs/`) drawn by one
  component, with an index built from their sections. YouTube videos are embedded from
  youtube-nocookie.com.
- **Toasts stack like notifications**: a new one appears at the bottom and the earlier ones slide up,
  instead of the second one being blocked while the first one is on screen. Each one can be closed.
- **The modal window** closes with Escape and with a click outside it, and gives the focus back.
- **Nothing loaded from other sites**: Font Awesome (cdnjs) is replaced by drawn icons (and brand
  logos from Simple Icons), and the Onest font is in the repository instead of Google Fonts. Every
  page now loads only from the site itself; only the Homelab document's third-party pictures and
  its YouTube videos come from outside, as before.
- **Images in WebP**: 7.9 MB of pictures down to 1.6 MB, at the same size (the profile picture at
  320 px).
- **One stylesheet** (`css/main.css` and four parts) instead of one per page.
- **Restore settings** (About) clears the saved preferences.

### Added

- **Blocks fade in as you scroll** (headings, timeline entries, stack cards, projects and document
  sections), as on Kinobu's website; off with reduced motion.
- **Project pictures as a gallery**: the phone screenshots in one row of thumbnails (four per row on
  small screens) instead of a long column, and every picture opens in full size.
- **Timelines redrawn** like Kinobu's website: a line fading from the accent colour, dots centred on
  it, and the newest entry highlighted with a halo.
- **Small touches**: the stack's items react
  to the pointer, and colours never animate on the first paint (no flash of the other mode).
- **Kinobu** in Documents: the project I am working on, the agentic Ubuntu desktop.
- **3.0.0 and 2.0.4 in the version history**, each with a picture of how it looks.
- **Accessibility**: a skip link, visible focus, labels for icon buttons, `alt` texts, the current
  page marked in the navigation, and respect for reduced motion.
- **Mobile**: a 16 px margin on small screens instead of a fixed 325 px column.
- **`tools/check-locales.mjs`** checks that Spanish and English have the same texts.
- **Work on Linux and Firefox**: the checks in `agents.md` (local server, Node, headless Firefox
  screenshots) replace the Windows setup used for 2.x.

### Removed

- **The Lusitano horse document**, its pictures and texts.
- **The Flipper Zero document**, which was never written beyond its introduction.
- The Discord link in the footer, which had no address.

### Fixed

- Three broken tags in the English texts (`<strong€300…`) and the date "Januray 2026".
- The tech stack's typos: "MVVM + Clean Architecture", "Object-Oriented Programming".
