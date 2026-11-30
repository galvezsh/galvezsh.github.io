'use strict';

import { createElement } from '../core/dom.js';
import createKinobuLogo from './kinobuLogo.js';
import createIcon from './icon.js';

/** The apps in the dock: their icon and which palette colour tints them. */
const DOCK_APPS = [
    { icon: 'terminal', tone: 'accent' },
    { icon: 'sparkles', tone: 'secondary' },
    { icon: 'leaf', tone: 'accent' },
    { icon: 'mic', tone: 'muted' },
    { icon: 'map', tone: 'secondary' },
    { icon: 'code', tone: 'muted' }
];

/** The system icons on the right of the top bar. */
const TRAY_ICONS = [ 'wifi', 'bluetooth', 'volume', 'battery' ];

/** How many workspaces the top bar shows (the first one, active, is drawn wider). */
const WORKSPACE_COUNT = 4;

/** The colours shown as small squares in the terminal (like fastfetch does). */
const PALETTE_SWATCHES = [ 'accent', 'secondary', 'muted', 'text', 'surface' ];

/**
 * Creates Kinobu's cover: a drawn GNOME desktop with Kinobu (the top bar as Kinobu sets it up,
 * wallpaper, a terminal with fastfetch, a notification and the dock), built only with HTML and CSS
 * and painted with this site's colours. It scales with the cover's width (CSS container units). Texts:
 * `covers.kinobu.*`.
 *
 * @param {object} context - The app context.
 * @returns {HTMLElement} The drawing.
 */
export default function createKinobuDesktop( context ) {
    const coverText = key => context.translate( `covers.kinobu.${ key }` );

    const topPanel = createTopBar( coverText );

    // Wallpaper with the terminal window and a notification
    const wallpaper = createElement( 'div', { class: 'desktop__wall', 'aria-hidden': 'true' },
        createKinobuLogo( { className: 'desktop__watermark' } ),
        createTerminalWindow( coverText ),
        createNotification( coverText )
    );

    // The dock
    const dockIcons = DOCK_APPS.map( app => createElement( 'span', { class: `dock__app tone-${ app.tone }` }, createIcon( app.icon, { size: 18 } ) ) );
    const dock = createElement( 'div', { class: 'desktop__dock', 'aria-hidden': 'true' }, dockIcons );

    return createElement( 'div', { class: 'desktop', role: 'img', 'aria-label': coverText( 'label' ) }, topPanel, wallpaper, dock );
}

/**
 * Creates the top bar as Kinobu sets it up: on the left the workspaces and the "Applications" and
 * "Places" menus; in the centre the date, the time and the weather; on the right the system icons.
 *
 * @param {(key: string) => string} coverText - Reads a text of the cover.
 * @returns {HTMLElement} The top bar.
 */
function createTopBar( coverText ) {
    const workspaceDots = Array.from( { length: WORKSPACE_COUNT }, ( unused, workspaceIndex ) => createElement( 'i', {
        class: workspaceIndex === 0 ? 'desktop__workspace desktop__workspace--active' : 'desktop__workspace'
    } ) );

    const leftSide = createElement( 'span', { class: 'desktop__left' },
        createElement( 'span', { class: 'desktop__workspaces' }, workspaceDots ),
        createElement( 'span', null, coverText( 'applications' ) ),
        createElement( 'span', null, coverText( 'places' ) )
    );

    const clockAndWeather = createElement( 'span', { class: 'desktop__clock' },
        createElement( 'span', null, coverText( 'date' ) ),
        createIcon( 'sun', { size: 14 } ),
        createElement( 'span', null, '16 °C' )
    );

    const systemIcons = createElement( 'span', { class: 'desktop__tray' },
        TRAY_ICONS.map( iconName => createIcon( iconName, { size: 14 } ) )
    );

    return createElement( 'div', { class: 'desktop__panel', 'aria-hidden': 'true' }, leftSide, clockAndWeather, systemIcons );
}

/**
 * Creates the terminal window, showing fastfetch with Kinobu's logo and a prompt.
 *
 * @param {(key: string) => string} coverText - Reads a text of the cover.
 * @returns {HTMLElement} The window.
 */
function createTerminalWindow( coverText ) {
    const titleBar = createElement( 'div', { class: 'window__bar' },
        createElement( 'span', { class: 'window__title' }, `${ coverText( 'terminal' ) } — ~` ),
        createElement( 'span', { class: 'window__buttons' }, createElement( 'i' ), createElement( 'i' ), createElement( 'i' ) )
    );

    const systemInformation = createElement( 'div', { class: 'term__info' },
        createElement( 'p', { class: 'term__user' }, 'kinobu', createElement( 'span', null, '@' ), 'tree' ),
        createElement( 'p', { class: 'term__rule' }, '──────────' ),
        createInfoLine( coverText( 'os' ), 'Ubuntu 26.04 LTS' ),
        createInfoLine( coverText( 'desktop' ), 'GNOME 50 · Wayland' ),
        createElement( 'p', null,
            createElement( 'span', { class: 'term__key' }, `${ coverText( 'theme' ) }: ` ),
            createElement( 'span', { class: 'term__value term__theme' }, 'Kinobu' )
        ),
        createInfoLine( coverText( 'agent' ), 'Claude Code' ),
        createElement( 'p', { class: 'term__swatches' }, PALETTE_SWATCHES.map( tone => createElement( 'i', { class: `tone-${ tone }` } ) ) )
    );

    const fastfetch = createElement( 'div', { class: 'term__fetch' },
        createKinobuLogo( { className: 'term__logo' } ),
        systemInformation
    );

    const prompt = createElement( 'p', { class: 'term__prompt' },
        createElement( 'span', null, '~ $ ' ),
        'kinobu --check',
        createElement( 'span', { class: 'term__cursor' } )
    );

    return createElement( 'div', { class: 'window' },
        titleBar,
        createElement( 'div', { class: 'window__body term' }, fastfetch, prompt )
    );
}

/**
 * Creates the notification in the corner of the desktop.
 *
 * @param {(key: string) => string} coverText - Reads a text of the cover.
 * @returns {HTMLElement} The notification.
 */
function createNotification( coverText ) {
    return createElement( 'div', { class: 'notice' },
        createElement( 'span', { class: 'notice__icon' }, createIcon( 'bell', { size: 16 } ) ),
        createElement( 'div', null,
            createElement( 'p', { class: 'notice__title' }, coverText( 'notice' ) ),
            createElement( 'p', null, coverText( 'noticeText' ) )
        )
    );
}

/**
 * Creates one line of fastfetch's information: a coloured name and its value.
 *
 * @param {string} name - The name, such as "OS".
 * @param {string} value - The value.
 * @returns {HTMLElement} The line.
 */
function createInfoLine( name, value ) {
    return createElement( 'p', null,
        createElement( 'span', { class: 'term__key' }, `${ name }: ` ),
        createElement( 'span', { class: 'term__value' }, value )
    );
}
