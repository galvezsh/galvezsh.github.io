# Digital Void (portfolio)

📖 [How it works inside](GUIDE.md)

The personal website and portfolio of Alberto Gálvez (agalvezsh): who I am, my experience, my
projects (with filters by category, technology and status) and my tech stack, in Spanish and
English. Version 4.0: a new interface over the same engine as 3.0.

Plain **HTML, CSS and JavaScript** (ES modules): no framework, no npm, no build step, nothing
loaded from other sites, except the live GitHub data of the projects (read from GitHub's public API)
and one YouTube video in the home server guide.

## Run it

ES modules need a web server, served from this folder's root (paths start with `/`):

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Pages

| Address | What it shows |
|---|---|
| `/` | Hero and quick facts, experience, featured projects, stack and knowledge, education and certifications, a call to action |
| `/contact/` | Email (with a copy button), LinkedIn, GitHub, CVs, what I'm open to, what I do best and soft skills |
| `/projects/` | Every project with search and filters (kept in the address: `?category=web&tech=kotlin&sort=name`) |
| `/projects/?id=<id>` | One project: summary, GitHub data, technologies, pictures, article, version history |

## Common changes

| To... | Edit |
|---|---|
| Add a project | `js/data/projects/<id>.js` (copy one), add it in `js/data/projects/index.js`, its texts in `projects.items.<id>` of `js/locales/<es,en>/main.js`, its article (optional) in `js/locales/<es,en>/articles/<id>.js`, pictures in `assets/projects/<id>/` |
| Add a technology or category for the filters | `js/data/catalog.js` (and the category's name in `projects.categories`) |
| GitHub data (stars, forks...) | Read live from GitHub (`js/services/github.js`); `js/data/github.js` is the snapshot used until it arrives or if GitHub fails |
| Featured projects on the home page | `featured: 1`, `2`, `3` in each project's file |
| Experience, education, certificates | `js/data/journey.js` and `home.experience`, `home.education` in the locales |
| The stack | `js/data/stack.js` |
| Name of the site, links, version | `js/data/site.js` |
| Photo, CVs, availability, quick facts, strengths, soft skills | `js/data/profile.js` and `assets/` |

Then check: `node tools/check-keys.mjs` (every text the data names exists) and
`node tools/check-locales.mjs` (English has every Spanish text).

## Documentation

| Document | What it has |
|---|---|
| [GUIDE.md](GUIDE.md) | How the website works inside: the empty HTML skeleton, the engine, the texts, the colours and every special piece |
| [AGENTS.md](AGENTS.md) | Architecture and code rules, for AI agents |

## Licence

To decide. The Onest font is under the SIL Open Font License 1.1 (`assets/fonts/OFL.txt`).
