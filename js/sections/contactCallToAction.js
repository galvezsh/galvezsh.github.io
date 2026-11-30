'use strict';

import { createElement, formatText } from '../core/dom.js';
import { createButton } from '../components/ui.js';
import createLogo from '../components/logo.js';

/**
 * Creates the home page's closing call to action: a short invitation and a button to the contact
 * page.
 *
 * @param {object} context - The app context.
 * @returns {HTMLElement} The section.
 */
export default function createContactCallToAction( context ) {
    const { translate, site } = context;

    const text = createElement( 'div', { class: 'cta__copy' },
        createElement( 'h2', { id: 'cta-title' }, translate( 'home.contact.title' ) ),
        createElement( 'p', { class: 'lead' }, formatText( translate( 'home.contact.lead' ) ) )
    );

    const buttons = createElement( 'div', { class: 'cta__actions' },
        createButton( { label: translate( 'home.contact.more' ), href: '/contact/', icon: 'arrow' } ),
        createButton( { label: translate( 'home.contact.email' ), href: site.links.email, icon: 'envelope', variant: 'ghost' } )
    );

    return createElement( 'section', { class: 'section section--tight', 'aria-labelledby': 'cta-title' },
        createElement( 'div', { class: 'container' },
            createElement( 'div', { class: 'cta reveal' }, createLogo( { spin: true, className: 'cta__logo' } ), text, buttons )
        )
    );
}
