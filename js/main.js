'use strict';

import App from './core/app.js';
import homePage from './pages/home.js';
import projectsPage from './pages/projects.js';
import contactPage from './pages/contact.js';
import notFoundPage from './pages/notFound.js';

/**
 * Entry point of every page: `<body data-page="...">` in the HTML names the page to draw in
 * `<div id="app">`.
 */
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
