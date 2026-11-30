'use strict';

import { createElement } from '../core/dom.js';
import createHeader from '../components/header.js';
import createFooter from '../components/footer.js';
import createLogo from '../components/logo.js';
import { createButton } from '../components/ui.js';

/** The "page not found" page (GitHub Pages serves `404.html` for every address that does not exist). */
const notFoundPage = {
    title: context => `${ context.translate( 'notFound.title' ) } · ${ context.site.name }`,

    /**
     * Draws the page.
     *
     * @param {object} context - The app context.
     * @returns {HTMLElement[]} The page.
     */
    render( context ) {
        const { translate } = context;

        const buttons = createElement( 'div', { class: 'hero__actions' },
            createButton( { label: translate( 'notFound.home' ), href: '/', icon: 'arrowLeft' } ),
            createButton( { label: translate( 'notFound.projects' ), href: '/projects/', icon: 'grid', variant: 'ghost' } )
        );

        const message = createElement( 'main', { id: 'main', tabindex: '-1', class: 'container not-found' },
            createLogo( { spin: true, className: 'not-found__logo' } ),
            createElement( 'p', { class: 'eyebrow' }, '404' ),
            createElement( 'h1', null, translate( 'notFound.title' ) ),
            createElement( 'p', { class: 'lead' }, translate( 'notFound.text' ) ),
            buttons
        );

        return [ ...createHeader( context ), message, createFooter( context ) ];
    }
};

export default notFoundPage;
