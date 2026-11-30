'use strict';

import { createElement, formatText } from '../core/dom.js';
import createIcon from './icon.js';

/**
 * Small building blocks shared by all the pages: buttons, sections, cards, chips and dates.
 */

/**
 * Creates a button, or a link that looks like one when `href` is given.
 *
 * @param {object} options
 * @param {string} options.label - The text.
 * @param {string} [options.href] - Turns it into a link to this address.
 * @param {string} [options.icon] - An icon before the text.
 * @param {'primary'|'ghost'} [options.variant] - The look: filled (`primary`) or outlined (`ghost`).
 * @param {boolean} [options.external] - Opens the link in a new tab.
 * @param {Function} [options.onClick] - What happens on click.
 * @returns {HTMLElement} The button or link.
 */
export function createButton( { label, href, icon, variant = 'primary', external = false, onClick } ) {
    const attributes = { class: [ 'button', `button--${ variant }` ], onClick };
    const content = [
        icon && createIcon( icon, { size: 18 } ),
        createElement( 'span', null, label )
    ];

    if ( !href ) {
        return createElement( 'button', { ...attributes, type: 'button' }, content );
    }

    return createElement( 'a', {
        ...attributes,
        href,
        target: external ? '_blank' : null,
        rel: external ? 'noopener' : null
    }, content );
}

/**
 * Creates a page section with its heading: a small line above (eyebrow), the title and an
 * optional introduction.
 *
 * @param {object} options
 * @param {string} options.id - The section's anchor (`#id` in the address).
 * @param {string} [options.eyebrow] - A small line above the title.
 * @param {string} options.title - The title.
 * @param {string} [options.lead] - An introduction (inline markup allowed).
 * @param {*} [options.aside] - Something to the right of the heading, such as a "see all" button.
 * @param {string} [options.className] - Extra classes.
 * @param {...*} content - What goes inside the section.
 * @returns {HTMLElement} The section.
 */
export function createSection( { id, eyebrow, title, lead, aside, className }, ...content ) {
    const titleId = `${ id }-title`;

    const headingText = createElement( 'div', null,
        eyebrow && createElement( 'p', { class: 'eyebrow' }, eyebrow ),
        createElement( 'h2', { id: titleId }, title ),
        lead && createElement( 'p', { class: 'lead' }, formatText( lead ) )
    );

    const heading = createElement( 'header', { class: [ 'section__head', 'reveal', aside && 'section__head--split' ] },
        headingText,
        aside
    );

    return createElement( 'section', { id, class: [ 'section', className ], 'aria-labelledby': titleId },
        createElement( 'div', { class: 'container' }, heading, content )
    );
}

/**
 * Creates a card with an icon, a title and a text.
 *
 * @param {object} options
 * @param {string} options.icon - The icon's name.
 * @param {string} options.title - The title.
 * @param {string} [options.subtitle] - A small line under the title.
 * @param {string|Array} options.text - The text (see {@link createParagraphs}).
 * @param {*} [options.footer] - Extra content at the bottom.
 * @returns {HTMLElement} The card.
 */
export function createCard( { icon, title, subtitle, text, footer } ) {
    return createElement( 'article', { class: 'card reveal' },
        createElement( 'span', { class: 'card__icon' }, createIcon( icon, { size: 22 } ) ),
        createElement( 'h3', { class: 'card__title' }, title ),
        subtitle && createElement( 'p', { class: 'card__subtitle' }, subtitle ),
        createElement( 'div', { class: 'card__text' }, createParagraphs( text ) ),
        footer && createElement( 'div', { class: 'card__footer' }, footer )
    );
}

/**
 * Creates paragraphs from a text: a single string is one paragraph; in a list, each string is a
 * paragraph and each list inside it becomes a bullet list. Inline markup is allowed everywhere.
 *
 * @param {string|Array<string|string[]>} text - The text.
 * @returns {HTMLElement[]} The `<p>` and `<ul>` elements.
 */
export function createParagraphs( text ) {
    const blocks = Array.isArray( text ) ? text : [ text ];

    return blocks.map( block => {
        const isBulletList = Array.isArray( block );

        if ( isBulletList ) {
            const listItems = block.map( item => createElement( 'li', null, formatText( item ) ) );

            return createElement( 'ul', { class: 'text-list' }, listItems );
        }

        return createElement( 'p', null, formatText( block ) );
    } );
}

/**
 * Creates a small rounded label (a "chip").
 *
 * @param {string} label - The text.
 * @param {object} [options]
 * @param {string} [options.icon] - An icon before the text.
 * @param {string} [options.variant] - Another look: `outline`, `tech` or a status (`active`...).
 * @returns {HTMLElement} The chip.
 */
export function createChip( label, { icon, variant } = {} ) {
    return createElement( 'span', { class: [ 'chip', variant && `chip--${ variant }` ] },
        icon && createIcon( icon, { size: 14 } ),
        label
    );
}

/**
 * Creates the chip of a technology, with its logo when it has one.
 *
 * @param {{ name: string, logo?: string }} technology - The technology (from `catalog.js`).
 * @returns {HTMLElement} The chip.
 */
export function createTechChip( technology ) {
    const logo = technology.logo && createElement( 'img', {
        src: `/assets/stack/${ technology.logo }`,
        alt: '',
        width: 14,
        height: 14,
        loading: 'lazy'
    } );

    return createElement( 'span', { class: 'chip chip--tech' }, logo, technology.name );
}

/**
 * Writes a `YYYY-MM` month in the visitor's language, such as "may 2025".
 *
 * @param {Function} translate - The translation function (for its language).
 * @param {string} yearAndMonth - The month, such as `2025-05`.
 * @returns {string} The month in words.
 */
export function formatMonth( translate, yearAndMonth ) {
    const [ year, month ] = yearAndMonth.split( '-' ).map( Number );
    const middleOfTheMonth = new Date( year, month - 1, 15 );

    return new Intl.DateTimeFormat( translate.intlLocale, { month: 'short', year: 'numeric' } ).format( middleOfTheMonth );
}

/**
 * Writes a project's period, such as "may 2025 – jun 2025" or "nov 2026 – present".
 *
 * @param {Function} translate - The translation function.
 * @param {{ start: string, end: string|null }} project - The project.
 * @returns {string} The period.
 */
export function formatPeriod( translate, { start, end } ) {
    if ( end === start ) {
        return formatMonth( translate, start );
    }

    const endText = end ? formatMonth( translate, end ) : translate( 'common.now' );

    return `${ formatMonth( translate, start ) } – ${ endText }`;
}
