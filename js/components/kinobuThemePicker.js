'use strict';

import { createElement } from '../core/dom.js';
import { getReadableTextColour } from '../core/theme.js';
import createKinobuDesktop from './kinobuDesktop.js';
import { defaultKinobuThemeId, kinobuThemes } from '../data/kinobuThemes.js';

/** The colours shown on each theme's button, as a small preview. */
const PREVIEW_COLOURS = [ 'bg', 'surface', 'accent', 'secondary', 'text' ];

/**
 * Creates the "Customisation" playground of Kinobu's page: a button per Kinobu theme and the drawn
 * desktop. Picking a theme recolours **only this area** (its CSS colour variables are written on
 * the area itself, not on the whole page), and the choice is not saved. It follows the page's
 * light or dark mode.
 *
 * @param {object} context - The app context.
 * @param {(key: string) => *} articleText - Reads a text of the article.
 * @returns {HTMLElement} The playground.
 */
export default function createKinobuThemePicker( context, articleText ) {
    let selectedThemeId = defaultKinobuThemeId;

    // The drawn desktop shows the selected theme's name in its terminal
    const desktop = createKinobuDesktop( context );
    const themeNameInDesktop = desktop.querySelector( '.term__theme' );

    // One button per theme, with its colours as a preview
    const themeButtons = kinobuThemes.map( theme => createElement( 'button', {
        class: 'theme-option',
        type: 'button',
        dataset: { theme: theme.id },
        onClick: () => selectTheme( theme.id )
    },
        createElement( 'span', { class: 'theme-option__preview', 'aria-hidden': 'true' },
            PREVIEW_COLOURS.map( colourName => createElement( 'i', { dataset: { colour: colourName } } ) )
        ),
        createElement( 'span', { class: 'theme-option__name' }, theme.name ),
        theme.origin && createElement( 'span', { class: 'theme-option__origin' }, articleText( 'customisation.basedOn' ).replace( '{origin}', theme.origin ) )
    ) );

    const playground = createElement( 'div', { class: 'theme-playground reveal' },
        createElement( 'div', { class: 'theme-playground__options', role: 'group', 'aria-label': articleText( 'customisation.picker' ) }, themeButtons ),
        createElement( 'div', { class: 'theme-playground__screen' }, desktop )
    );

    /**
     * Selects a theme and paints the playground with it.
     *
     * @param {string} themeId - The theme's id.
     */
    function selectTheme( themeId ) {
        selectedThemeId = themeId;
        paint( context.getState().scheme );
    }

    /**
     * Writes the selected theme's palette on the playground and updates the buttons.
     *
     * @param {'dark'|'light'} scheme - The page's scheme.
     */
    function paint( scheme ) {
        const selectedTheme = kinobuThemes.find( theme => theme.id === selectedThemeId );
        const palette = selectedTheme[ scheme ];

        // The colours of this area only
        for ( const [ colourName, colourValue ] of Object.entries( palette ) ) {
            playground.style.setProperty( `--${ colourName }`, colourValue );
        }
        playground.style.setProperty( '--on-accent', getReadableTextColour( palette.accent ) );

        if ( themeNameInDesktop ) {
            themeNameInDesktop.textContent = selectedTheme.name;
        }

        // Each button shows its own theme's colours and whether it is the selected one
        themeButtons.forEach( ( button, themeIndex ) => {
            const theme = kinobuThemes[ themeIndex ];

            button.setAttribute( 'aria-pressed', String( theme.id === selectedThemeId ) );

            for ( const swatch of button.querySelectorAll( '[data-colour]' ) ) {
                swatch.style.background = theme[ scheme ][ swatch.dataset.colour ];
            }
        } );
    }

    // Paint now, and again whenever the page switches between light and dark
    context.watchState( ( state, changedKeys ) => {
        if ( changedKeys.includes( '*' ) || changedKeys.includes( 'scheme' ) ) {
            paint( state.scheme );
        }
    } );

    return playground;
}
