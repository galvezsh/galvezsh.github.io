# Portfolio (Digital Void 4.0)
Status: approved (2026-11-30, the author: "puedes comenzar"; details are tuned as we go)

## Goal
A new version of the author's personal website (galvezsh.github.io, DigitalVoid): a presentation
of who the author is plus a growing list of projects, mostly published on GitHub. The look of Kinobu Web
(header, footer, cards, glow, timelines) with DigitalVoid's Void palette and its content. The
engine stays DigitalVoid's / Kinobu Web's: plain HTML, CSS and ES modules, no dependencies.

## User stories
- As a recruiter, I want to see at once who the author is, what they do, whether they are available and how
  to contact them or download their CV.
- As a visitor, I want to browse all the projects and filter them (category, technology, status,
  text) because there will be more than ten.
- As a visitor, I want a page per project with what it is, its technologies, pictures, links and,
  when there is one, a long article.
- As the author, I want to add a project by adding a data file, its texts and its pictures,
  without touching components.
- As the author, I want room for GitHub data (stars, forks, language, last update) per project,
  filled later from GitHub.

## Acceptance criteria
- AC1: `/` shows, in this order: the hero (photo, name, role, availability, contacts, both CVs)
  with quick facts, work experience (role, company, dates, one line, "see more"; other jobs
  apart), the three featured projects (the most worked-on), stack and knowledge, education and
  certifications, and a call to action to the contact page.
- AC11: `/contact/` shows the email (copy button), LinkedIn, GitHub, CVs, what the author is open
  to, what they do best and their soft skills.
- AC2: `/projects/` lists every project as a card; a search box and selects for category,
  technology, status and order filter and sort the list without reloading, show the count, and
  keep the choice in the address (`?category=web&tech=kotlin`).
- AC3: If no project matches, the list says so and offers to clear the filters.
- AC4: `/projects/?id=<id>` shows that project: category, status, dates, summary, technologies,
  links, GitHub data, gallery (opens a picture viewer), its article with an index when it has one
  and its version history when it has one. An unknown id shows a "not found" message.
- AC5: Certifications link to their PDFs. (The separate journey page was dropped on 2026-11-30.)
- AC6: The header (brand, navigation, light/dark) and the footer (links, social, preferences
  reset) are on every page; on 390 px the navigation is reachable through a menu button.
- AC7: Projects: Digital Void (this website, with its version history), Kinobu, OMVE, Homelab
  (the home server guide), Rick and Morty DB and Notifier.
- AC8: GitHub data shows on cards and on the project page, read live from GitHub's public API by
  the visitor's browser (one call for all repositories, one per project for its commits, kept an
  hour); until it arrives or if it fails, the snapshot in `js/data/github.js` is shown. Private
  repositories show "private", without a link.
- AC9: Nothing is loaded from other sites except GitHub's public API (AC8) and the Homelab
  article's YouTube video (youtube-nocookie).
- AC10: Dark and light mode, saved in the browser; reduced motion respected; no horizontal scroll
  at 390 px.

## Out of scope (for now)
- Languages other than Spanish and English (a locale folder and a line).
- Redirects from the old URLs (`/home/`, `/about/`, `/documents/...`): when it replaces the old site.
- The final name and domain (digitalvoid.es expires soon): the name lives in `js/data/site.js`.

## Open questions
- Final name and domain.
- Real screenshots for Kinobu and Kinobu Web (covers are drawn until then).
