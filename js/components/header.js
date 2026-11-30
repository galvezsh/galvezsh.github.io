'use strict';

import { createElement } from '../core/dom.js';
import { languages } from '../core/i18n.js';
import createIcon from './icon.js';
import createLogo from './logo.js';
import createLanguageMenu from './languageMenu.js';

/**
 * Creates the top bar: the brand, the site's pages, the light/dark switch, the language menu and,
 * on narrow screens, a button that opens the pages.
 *
 * @param {object} context - The app context.
 * @returns {HTMLElement[]} The "skip to content" link and the header.
 */
export default function createHeader( context ) {
    const { translate, site } = context;
    const currentPage = document.body.dataset.page;

    // Brand: logo and name, linking to the home page
    const brand = createElement( 'a', { class: 'brand', href: '/', 'aria-label': translate( 'header.homeLabel', { name: site.name } ) },
        createLogo( { className: 'brand__logo' } ),
        createElement( 'span', { class: 'brand__name' }, site.name )
    );

    // The site's pages; the current one is marked
    const pageLinks = site.navigation.map( page => createElement( 'a', {
        href: page.href,
        'aria-current': page.page === currentPage ? 'page' : null
    }, translate( `header.${ page.id }` ) ) );

    const navigation = createElement( 'nav', { class: 'site-nav', id: 'site-nav', 'aria-label': translate( 'header.nav' ) }, pageLinks );

    // Buttons on the right
    const actions = createElement( 'div', { class: 'site-header__actions' },
        createModeButton( context ),
        Object.keys( languages ).length > 1 && createLanguageMenu( context ),
        createMenuButton( context, navigation )
    );

    const header = createElement( 'header', { class: 'site-header' },
        createElement( 'div', { class: 'container site-header__inner' }, brand, navigation, actions )
    );

    const skipLink = createElement( 'a', { class: 'skip-link', href: '#main' }, translate( 'header.skip' ) );

    return [ skipLink, header ];
}

/**
 * Creates the button that switches between light and dark mode. Its icon shows the mode it
 * switches to (a sun while dark, a moon while light).
 *
 * @param {object} context - The app context.
 * @returns {HTMLButtonElement} The button.
 */
function createModeButton( context ) {
    const { translate } = context;

    const modeButton = createElement( 'button', {
        class: 'icon-button',
        type: 'button',
        onClick: () => {
            const isDark = context.getState().scheme === 'dark';
            context.setState( { mode: isDark ? 'light' : 'dark' } );
        }
    } );

    // Keep the icon and the label in step with the mode
    context.watchState( state => {
        const switchesToLight = state.scheme === 'dark';
        const label = translate( switchesToLight ? 'header.toLight' : 'header.toDark' );

        modeButton.replaceChildren( createIcon( switchesToLight ? 'sun' : 'moon' ) );
        modeButton.setAttribute( 'aria-label', label );
        modeButton.title = label;
    } );

    return modeButton;
}

/**
 * Creates the menu button shown on narrow screens: it opens and closes the site's pages.
 *
 * @param {object} context - The app context.
 * @param {HTMLElement} navigation - The navigation it opens.
 * @returns {HTMLButtonElement} The button.
 */
function createMenuButton( context, navigation ) {
    const menuButton = createElement( 'button', {
        class: 'icon-button site-header__menu',
        type: 'button',
        'aria-controls': 'site-nav',
        'aria-expanded': 'false',
        'aria-label': context.translate( 'header.menu' ),
        onClick: () => {
            const isOpen = navigation.classList.toggle( 'site-nav--open' );

            menuButton.setAttribute( 'aria-expanded', String( isOpen ) );
            menuButton.replaceChildren( createIcon( isOpen ? 'close' : 'menu' ) );
        }
    }, createIcon( 'menu' ) );

    return menuButton;
}
