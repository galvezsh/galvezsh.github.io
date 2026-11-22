'use strict';

import App from './core/app.js';
import home from './pages/home.js';
import about from './pages/about.js';
import documents from './pages/documents.js';
import documentPage from './pages/document.js';
import notFound from './pages/notFound.js';

/**
 * Entry point of every page: `<body data-page="...">` names the page to render in `#app`
 * (a document page also has `data-doc="<id>"`).
 */
const pages = { home, about, documents, document: documentPage, notFound };
const root = window.document.getElementById('app');

new App({ root, page: pages[window.document.body.dataset.page] ?? notFound });
