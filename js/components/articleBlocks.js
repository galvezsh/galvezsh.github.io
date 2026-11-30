'use strict';

import { createElement, formatText } from '../core/dom.js';
import createIcon from './icon.js';
import createTimeline from './timeline.js';
import { createCard } from './ui.js';

/**
 * The richer blocks an article can use besides texts, pictures and videos (see `article.js`):
 * cards, checklists, a notice, a code box, a list of commands and release timelines. Each one
 * receives `articleText( key )`, which reads a text of the article.
 */

/**
 * Creates a grid of cards. Block: `{ cards: 'group', items: [ { id, icon, name?, keys? } ],
 * subtitle?: 'key' }`. Texts: `<group>.<id>.title` (or the item's `name`), `<group>.<id>.text` and,
 * with `subtitle`, `<group>.<id>.<subtitle>`. `keys` adds a keyboard shortcut at the bottom.
 *
 * @param {(key: string) => *} articleText - Reads a text of the article.
 * @param {object} block - The block.
 * @returns {HTMLElement} The grid.
 */
export function createCardsBlock( articleText, block ) {
    const cards = block.items.map( item => {
        const itemText = key => articleText( `${ block.cards }.${ item.id }.${ key }` );

        return createCard( {
            icon: item.icon,
            title: item.name ?? itemText( 'title' ),
            subtitle: block.subtitle ? itemText( block.subtitle ) : null,
            text: itemText( 'text' ),
            footer: item.keys ? createShortcut( item.keys ) : null
        } );
    } );

    return createElement( 'div', { class: 'article-cards' }, cards );
}

/**
 * Creates a list where every line starts with a tick. Block: `{ checklist: 'key', title?: 'key' }`;
 * the checklist's text is a list of strings.
 *
 * @param {(key: string) => *} articleText - Reads a text of the article.
 * @param {object} block - The block.
 * @returns {HTMLElement} The list, with its title.
 */
export function createChecklistBlock( articleText, block ) {
    const lines = articleText( block.checklist ).map( line => createElement( 'li', null,
        createIcon( 'check', { size: 18 } ),
        createElement( 'span', null, formatText( line ) )
    ) );

    return createElement( 'div', { class: 'article-checklist' },
        block.title && createElement( 'h3', null, articleText( block.title ) ),
        createElement( 'ul', { class: 'checklist' }, lines )
    );
}

/**
 * Creates a notice that stands out (a warning). Block: `{ callout: 'key' }`; texts `<key>.title`
 * and `<key>.text`.
 *
 * @param {(key: string) => *} articleText - Reads a text of the article.
 * @param {object} block - The block.
 * @returns {HTMLElement} The notice.
 */
export function createCalloutBlock( articleText, block ) {
    return createElement( 'div', { class: 'callout', role: 'note' },
        createIcon( 'warning', { size: 20 } ),
        createElement( 'div', null,
            createElement( 'p', { class: 'callout__title' }, articleText( `${ block.callout }.title` ) ),
            createElement( 'p', null, formatText( articleText( `${ block.callout }.text` ) ) )
        )
    );
}

/**
 * Creates a terminal-like box with code to copy. Block: `{ code: 'the code', codeTitle?: 'bash' }`.
 * Each line starts with a `$` prompt that is not copied.
 *
 * @param {object} context - The app context (for the texts and the notices).
 * @param {object} block - The block.
 * @returns {HTMLElement} The box.
 */
export function createCodeBlock( context, block ) {
    const { translate } = context;
    const copyLabel = createElement( 'span', { class: 'visually-hidden' }, translate( 'common.copy' ) );

    const copyButton = createElement( 'button', {
        class: 'code__copy',
        type: 'button',
        title: translate( 'common.copy' ),
        onClick: copyCode
    }, createIcon( 'copy', { size: 18 } ), copyLabel );

    /** Copies the code, and shows a tick for a moment and a notice. */
    async function copyCode() {
        try {
            await navigator.clipboard.writeText( block.code );

            copyButton.replaceChildren( createIcon( 'check', { size: 18 } ), copyLabel );
            setTimeout( () => copyButton.replaceChildren( createIcon( 'copy', { size: 18 } ), copyLabel ), 2000 );

            context.showToast( translate( 'common.copied' ) );
        } catch {
            context.showToast( translate( 'common.copyFailed' ) );
        }
    }

    const titleBar = createElement( 'div', { class: 'code__bar' },
        createElement( 'span', { class: 'code__dots', 'aria-hidden': 'true' }, createElement( 'i' ), createElement( 'i' ), createElement( 'i' ) ),
        createElement( 'span', { class: 'code__title' }, block.codeTitle ?? 'bash' ),
        copyButton
    );

    const codeLines = block.code.split( '\n' ).map( line => createElement( 'span', { class: 'code__line' },
        createElement( 'span', { class: 'code__prompt', 'aria-hidden': 'true' }, '$ ' ),
        line
    ) );

    return createElement( 'div', { class: 'code' },
        titleBar,
        createElement( 'pre', null, createElement( 'code', null, codeLines ) )
    );
}

/**
 * Creates a list of commands with what each one does. Block: `{ commands: 'key', title?: 'key',
 * items: [ { id, command } ] }`; texts `<key>.<id>`.
 *
 * @param {(key: string) => *} articleText - Reads a text of the article.
 * @param {object} block - The block.
 * @returns {HTMLElement} The list, with its title.
 */
export function createCommandsBlock( articleText, block ) {
    const rows = block.items.map( item => createElement( 'div', { class: 'commands__row' },
        createElement( 'dt', null, createElement( 'code', null, item.command ) ),
        createElement( 'dd', null, formatText( articleText( `${ block.commands }.${ item.id }` ) ) )
    ) );

    return createElement( 'div', { class: 'article-commands' },
        block.title && createElement( 'h3', null, articleText( block.title ) ),
        createElement( 'dl', { class: 'commands' }, rows )
    );
}

/**
 * Creates release timelines side by side. Block: `{ timelines: [ { id, title, icon, releases:
 * [ { id, version, date?, status? } ] } ] }`. Texts: `releases.items.<id>` for each release and
 * `releases.<status>` for the labels (`latest`, `next`, `unreleased`).
 *
 * @param {Function} translate - The translation function (for the dates).
 * @param {(key: string) => *} articleText - Reads a text of the article.
 * @param {object} block - The block.
 * @returns {HTMLElement} The timelines.
 */
export function createReleaseTimelinesBlock( translate, articleText, block ) {
    const dateFormatter = new Intl.DateTimeFormat( translate.intlLocale, { day: 'numeric', month: 'long', year: 'numeric' } );

    const columns = block.timelines.map( timeline => {
        const entries = timeline.releases.map( release => ( {
            title: release.version,
            tag: release.status ? articleText( `releases.${ release.status }` ) : null,
            date: release.date ? dateFormatter.format( new Date( `${ release.date }T12:00:00` ) ) : null,
            text: articleText( `releases.items.${ release.id }` ),
            status: release.status
        } ) );

        return createElement( 'div', { class: `timelines__column timelines__column--${ timeline.id }` },
            createElement( 'h3', { class: 'timelines__title reveal' }, createIcon( timeline.icon, { size: 22 } ), articleText( timeline.title ) ),
            createTimeline( entries )
        );
    } );

    return createElement( 'div', { class: 'timelines' }, columns );
}

/**
 * Creates a keyboard shortcut such as Super + K.
 *
 * @param {string[]} keys - The keys, in order.
 * @returns {HTMLElement} The shortcut.
 */
function createShortcut( keys ) {
    const parts = keys.flatMap( ( key, keyIndex ) => [
        keyIndex > 0 && createElement( 'span', { class: 'shortcut__plus', 'aria-hidden': 'true' }, '+' ),
        createElement( 'kbd', null, key )
    ] );

    return createElement( 'span', { class: 'shortcut' }, parts );
}
