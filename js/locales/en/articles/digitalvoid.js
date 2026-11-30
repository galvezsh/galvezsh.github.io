'use strict';

/** The "digitalvoid" project's article, in English. */
export default {
    index: {
        idea: "The idea",
        engine: "The engine",
        efficient: "Everything inside",
        add: "Adding a project"
    },
    content: {
        idea: [
            "I wanted a website that was truly mine: one I could understand line by line, that loaded instantly and that could grow without depending on anyone. That is why it uses no React, no Bootstrap and no framework at all: **only what the browser already knows how to do**.",
            "Each version has rewritten the previous one with what I learned. Version 4.0 keeps the 3.0 engine, rewritten so anyone can read it, and changes the face: a new, more modern interface and a website designed as a portfolio."
        ],
        engine: [
            "The engine fits in a few files in `js/core/`:",
            [
                "**`createElement()`** (`dom.js`) creates each element with `document.createElement`; text always goes in as text, never as HTML, so nothing can inject code.",
                "**An observable store** (`store.js`) keeps the language and mode in the browser (no cookies) and tells whoever needs it when they change.",
                "**Languages on demand** (`i18n.js`): each language is a file that is only downloaded when used, each project's article only loads on its own page and components read the texts with `translate( 'key' )`.",
                "**Seven-colour themes** (`theme.js`): switching between light and dark only rewrites a few CSS variables, without redrawing the page.",
                "**Components as functions** `createX( context )`: `createProjectCard`, `createTimeline` or `openPictureViewer` are written once and reused on every page; the `context` gives them the texts, the preferences and the notices.",
                "**Code for people**: names that say what they do, small functions and separate blocks, in the same style as 2.x. The repository's `GUIDE.md` explains how everything works inside."
            ]
        ],
        efficient: [
            "Everything it needs is inside: the font (Onest) is served by the website itself, the icons are drawn in SVG from the code and the pictures are WebP.",
            "**Zero dependencies and no requests to other sites**, except one YouTube video in the home server guide. No build step: what is in the repository is exactly what is served."
        ],
        add: "Adding a project touches no component: a data file in `js/data/projects/`, its texts and its pictures in `assets/projects/`. The cards, the filters and the project page appear on their own."
    },
    history: {
        v4: {
            name: "Digital Void",
            date: "November 2026 - Present",
            content: "A full redesign of the interface and the website turned into a portfolio: projects with filters and their own page, room for GitHub data, experience on the home page, a contact page, English, a picture viewer and native dialogs. The 3.0 engine stays, rewritten to read easily."
        },
        v3: {
            name: "Digital Void",
            date: "November 2026",
            content: "A full rebuild of the engine without changing its essence: components that build the elements with `h()` (no `innerHTML`), preferences saved in the browser instead of cookies, language and mode detected from the browser, texts and documents as data, stacking notifications, WebP images and no external dependencies (own icons and font)."
        },
        v2: {
            name: "Digital Void",
            date: "September 2025 - November 2026",
            content: "Own component-based rendering engine with JavaScript classes, pages in folders with clean URLs, multi-language (Spanish and English), light and dark mode saved in cookies, and personal documents."
        },
        v031: {
            name: "Gálvez's studio",
            date: "October 2024 - July 2025",
            content: "Full UI redesign and code rebuild, dropped Bootstrap and AnimateCSS, and renamed to 'El estudio de Gálvez'."
        },
        v0211: {
            name: "GSSR Web",
            date: "January 2023 - October 2024",
            content: "Full development of GSSR Web, object-oriented, function-based JavaScript engine, local integration of Bootstrap 5.2.3 and AnimateCSS 4.1.1."
        },
        v011: {
            name: "GSSR Web",
            date: "September 2022 - January 2023",
            content: "Interface update and premature development of the custom JavaScript engine."
        },
        v010: {
            name: "GSSR Web",
            date: "August 2022 - September 2022",
            content: "Birth of GSSR Web, basic structure design and development."
        }
    }
};
