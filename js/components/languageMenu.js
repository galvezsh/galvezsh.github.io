'use strict';

import { createElement } from '../core/dom.js';
import { languages } from '../core/i18n.js';
import createIcon from './icon.js';

/**
 * Creates the language button and its menu, with every language in its own name. The menu opens
 * on click and closes with Escape, with a click outside it or after choosing; the arrow keys move
 * between the languages.
 *
 * @param {object} context - The app context.
 * @returns {HTMLElement} The button with its menu.
 */
export default function createLanguageMenu( context ) {
    const { translate } = context;
    const currentLanguage = translate.languageCode;
    const menuId = 'language-menu';

    // One button per language; the current one is marked
    const languageItems = Object.entries( languages ).map( ( [ languageCode, language ] ) => {
        const languageButton = createElement( 'button', {
            class: 'menu__item',
            type: 'button',
            lang: languageCode,
            'aria-current': languageCode === currentLanguage ? 'true' : null,
            onClick: () => {
                closeMenu();
                context.setState( { language: languageCode } );
            }
        },
            createElement( 'span', null, language.name ),
            createElement( 'span', { class: 'menu__code' }, languageCode.toUpperCase() )
        );

        return createElement( 'li', null, languageButton );
    } );

    const menu = createElement( 'ul', { class: 'menu', id: menuId, hidden: true, 'aria-label': translate( 'header.languages' ) }, languageItems );

    // The button that opens the menu
    const currentLanguageLabel = translate( 'header.language', { current: languages[ currentLanguage ].name } );

    const toggleButton = createElement( 'button', {
        class: 'icon-button icon-button--text',
        type: 'button',
        'aria-haspopup': 'true',
        'aria-expanded': 'false',
        'aria-controls': menuId,
        'aria-label': currentLanguageLabel,
        title: currentLanguageLabel,
        onClick: () => ( menu.hidden ? openMenu() : closeMenu() )
    }, createIcon( 'globe' ), createElement( 'span', null, currentLanguage.toUpperCase() ) );

    const wrapper = createElement( 'div', { class: 'menu-wrap' }, toggleButton, menu );

    /** @returns {HTMLButtonElement[]} The language buttons. */
    const getLanguageButtons = () => [ ...menu.querySelectorAll( '.menu__item' ) ];

    /**
     * Closes the menu when the pointer goes down outside it.
     *
     * @param {PointerEvent} event - The event.
     */
    function handlePointerDown( event ) {
        if ( !wrapper.contains( event.target ) ) {
            closeMenu();
        }
    }

    /**
     * Escape closes the menu; the arrows, Home and End move the focus between languages.
     *
     * @param {KeyboardEvent} event - The event.
     */
    function handleKeyDown( event ) {
        const buttons = getLanguageButtons();
        const focusedIndex = buttons.indexOf( document.activeElement );
        const targetIndexByKey = {
            ArrowDown: focusedIndex + 1,
            ArrowUp: focusedIndex - 1,
            Home: 0,
            End: buttons.length - 1
        };

        if ( event.key === 'Escape' ) {
            closeMenu();
            toggleButton.focus();
            return;
        }

        if ( event.key in targetIndexByKey ) {
            event.preventDefault();

            const targetIndex = ( targetIndexByKey[ event.key ] + buttons.length ) % buttons.length;
            buttons[ targetIndex ].focus();
        }
    }

    /** Opens the menu and puts the focus on the current language. */
    function openMenu() {
        menu.hidden = false;
        toggleButton.setAttribute( 'aria-expanded', 'true' );

        const currentButton = menu.querySelector( '[aria-current]' ) ?? getLanguageButtons()[ 0 ];
        currentButton.focus();

        document.addEventListener( 'pointerdown', handlePointerDown );
        document.addEventListener( 'keydown', handleKeyDown );
    }

    /** Closes the menu. */
    function closeMenu() {
        menu.hidden = true;
        toggleButton.setAttribute( 'aria-expanded', 'false' );

        document.removeEventListener( 'pointerdown', handlePointerDown );
        document.removeEventListener( 'keydown', handleKeyDown );
    }

    return wrapper;
}
