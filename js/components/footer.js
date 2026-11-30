'use strict';

import { createElement } from '../core/dom.js';
import createIcon from './icon.js';
import createLogo from './logo.js';
import { openConfirmDialog } from './dialog.js';

/**
 * Creates the bottom of every page: the brand, the pages, the social links, the author, the
 * version and the preferences notice (this site keeps only the language and the mode, in the
 * browser) with a button to reset them.
 *
 * @param {object} context - The app context.
 * @returns {HTMLElement} The footer.
 */
export default function createFooter( context ) {
    const { translate, site } = context;

    // Brand and tagline
    const brand = createElement( 'div', { class: 'site-footer__brand' },
        createLogo( { className: 'site-footer__logo' } ),
        createElement( 'div', null,
            createElement( 'p', { class: 'site-footer__name' }, site.name ),
            createElement( 'p', { class: 'site-footer__tagline' }, translate( 'footer.tagline' ) )
        )
    );

    // The site's pages and its source code
    const pageLinks = site.navigation.map( page => createElement( 'a', { href: page.href }, translate( `header.${ page.id }` ) ) );
    const sourceLink = createElement( 'a', { href: site.links.repository, target: '_blank', rel: 'noopener' }, translate( 'footer.source' ) );
    const links = createElement( 'nav', { class: 'site-footer__links', 'aria-label': translate( 'footer.pages' ) }, pageLinks, sourceLink );

    // Social networks
    const socialItems = site.social.map( network => createElement( 'li', null,
        createElement( 'a', {
            class: 'icon-button',
            href: site.links[ network.linkKey ],
            target: '_blank',
            rel: 'noopener',
            'aria-label': network.label,
            title: network.label
        }, createIcon( network.icon, { size: 18 } ) )
    ) );
    const social = createElement( 'ul', { class: 'site-footer__social', 'aria-label': translate( 'footer.social' ) }, socialItems );

    // Bottom line: author, preferences and version
    const resetButton = createElement( 'button', {
        class: 'link-button',
        type: 'button',
        onClick: () => askToResetPreferences( context )
    }, createIcon( 'reset', { size: 15 } ), translate( 'footer.reset.button' ) );

    const bottomLine = createElement( 'div', { class: 'site-footer__meta' },
        createElement( 'p', null, translate( 'footer.by', { year: new Date().getFullYear(), author: site.author, handle: site.handle } ) ),
        createElement( 'p', { class: 'site-footer__prefs' }, translate( 'footer.prefs' ), ' ', resetButton ),
        createElement( 'p', null, translate( 'footer.version', { version: site.version } ) )
    );

    return createElement( 'footer', { class: 'site-footer' },
        createElement( 'div', { class: 'container site-footer__inner' }, brand, links, social, bottomLine )
    );
}

/**
 * Asks the visitor to confirm, then forgets their saved preferences.
 *
 * @param {object} context - The app context.
 */
function askToResetPreferences( context ) {
    const { translate } = context;

    openConfirmDialog( context, {
        title: translate( 'footer.reset.title' ),
        text: translate( 'footer.reset.text' ),
        confirmLabel: translate( 'footer.reset.confirm' ),
        onConfirm: context.resetPreferences
    } );
}
