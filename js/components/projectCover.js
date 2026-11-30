'use strict';

import { createElement } from '../core/dom.js';
import createIcon from './icon.js';
import createKinobuDesktop from './kinobuDesktop.js';
import { categories } from '../data/catalog.js';

/**
 * Creates a project's cover. Depending on the project's `cover` field it is:
 * - `{ image }`: a picture;
 * - `{ phones: [...] }`: three phone screenshots side by side;
 * - `{ drawn: 'kinobu' }`: Kinobu's drawn desktop;
 * - nothing: a drawn cover with the category's icon and the project's name over the void.
 *
 * @param {object} context - The app context.
 * @param {object} project - The project.
 * @param {object} [options]
 * @param {boolean} [options.loadNow] - Loads the picture at once (the project page's cover)
 *   instead of when it scrolls into view.
 * @returns {HTMLElement} The cover.
 */
export default function createProjectCover( context, project, { loadNow = false } = {} ) {
    const cover = project.cover ?? {};
    const loading = loadNow ? 'eager' : 'lazy';

    if ( cover.image ) {
        return createElement( 'div', { class: 'cover' },
            createElement( 'img', { class: 'cover__image', src: cover.image, alt: '', loading } )
        );
    }

    if ( cover.phones ) {
        const phoneScreens = cover.phones.map( screenshot => createElement( 'img', { class: 'cover__phone', src: screenshot, alt: '', loading } ) );

        return createElement( 'div', { class: 'cover cover--phones' }, phoneScreens );
    }

    if ( cover.drawn === 'kinobu' ) {
        return createElement( 'div', { class: 'cover cover--desktop' }, createKinobuDesktop( context ) );
    }

    return createDrawnCover( context, project );
}

/**
 * Creates the generic drawn cover: the icon of the project's first category inside rings, and
 * its name underneath.
 *
 * @param {object} context - The app context.
 * @param {object} project - The project.
 * @returns {HTMLElement} The cover.
 */
function createDrawnCover( context, project ) {
    const firstCategory = categories.find( category => category.id === project.categories[ 0 ] );
    const iconName = firstCategory?.icon ?? 'folder';
    const projectName = context.translate( `projects.items.${ project.id }.name` );

    return createElement( 'div', { class: 'cover cover--drawn', 'aria-hidden': 'true' },
        createElement( 'span', { class: 'cover__rings' } ),
        createElement( 'span', { class: 'cover__icon' }, createIcon( iconName, { size: 34 } ) ),
        createElement( 'span', { class: 'cover__name' }, projectName )
    );
}
