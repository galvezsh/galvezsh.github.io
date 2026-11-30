'use strict';

import { themes, defaultThemeId } from '../data/themes.js';

/** The modes a visitor can choose; `system` follows the browser's preference. */
export const modes = [ 'system', 'dark', 'light' ];

const systemPrefersDark = window.matchMedia( '(prefers-color-scheme: dark)' );

/**
 * Finds a theme by its id.
 *
 * @param {string} themeId - The theme's id.
 * @returns {object} The theme, or the default one when there is none with that id.
 */
export function findTheme( themeId ) {
    const theme = themes.find( candidate => candidate.id === themeId );

    return theme ?? themes.find( candidate => candidate.id === defaultThemeId );
}

/**
 * Turns a mode into the colour scheme actually shown.
 *
 * @param {string} mode - One of {@link modes}.
 * @returns {'dark'|'light'} The scheme.
 */
export function getSchemeForMode( mode ) {
    if ( mode === 'dark' || mode === 'light' ) {
        return mode;
    }

    return systemPrefersDark.matches ? 'dark' : 'light';
}

/**
 * Writes a theme's palette as CSS variables on `<html>`: every colour of the page reads them, so
 * the whole page changes colour without being drawn again.
 *
 * @param {string} themeId - The theme's id.
 * @param {string} mode - One of {@link modes}.
 * @returns {'dark'|'light'} The scheme that was applied.
 */
export function applyTheme( themeId, mode ) {
    const theme = findTheme( themeId );
    const scheme = getSchemeForMode( mode );
    const palette = theme[ scheme ];
    const htmlElement = document.documentElement;

    // Tell CSS which theme and scheme are on
    htmlElement.dataset.theme = theme.id;
    htmlElement.dataset.scheme = scheme;
    htmlElement.style.colorScheme = scheme;

    // One CSS variable per colour of the palette
    for ( const [ colourName, colourValue ] of Object.entries( palette ) ) {
        htmlElement.style.setProperty( `--${ colourName }`, colourValue );
    }

    htmlElement.style.setProperty( '--on-accent', getReadableTextColour( palette.accent ) );

    // The colour of the browser's bar on phones
    document.querySelector( 'meta[name="theme-color"]' )?.setAttribute( 'content', palette.bg );

    return scheme;
}

/**
 * Calls a function whenever the operating system switches between dark and light.
 *
 * @param {() => void} listener - The function.
 */
export function onSystemSchemeChange( listener ) {
    systemPrefersDark.addEventListener( 'change', listener );
}

/**
 * Chooses black or white text, whichever reads better on a background colour.
 *
 * @param {string} backgroundHex - A colour such as `#7878C8`.
 * @returns {string} `#111111` (dark text) or `#ffffff` (white text).
 */
export function getReadableTextColour( backgroundHex ) {
    const backgroundLuminance = getLuminance( backgroundHex );

    const contrastWithWhite = 1.05 / ( backgroundLuminance + 0.05 );
    const contrastWithBlack = ( backgroundLuminance + 0.05 ) / ( getLuminance( '#111111' ) + 0.05 );

    return contrastWithBlack > contrastWithWhite ? '#111111' : '#ffffff';
}

/**
 * The relative luminance of a colour, as defined by the WCAG accessibility guidelines.
 *
 * @param {string} hex - A colour in `#RRGGBB` form.
 * @returns {number} From 0 (black) to 1 (white).
 */
function getLuminance( hex ) {
    const [ red, green, blue ] = [ 1, 3, 5 ].map( position => {
        const channel = parseInt( hex.slice( position, position + 2 ), 16 ) / 255;

        return channel <= 0.03928 ? channel / 12.92 : ( ( channel + 0.055 ) / 1.055 ) ** 2.4;
    } );

    return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}
