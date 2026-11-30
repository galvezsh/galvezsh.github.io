'use strict';

import { createElement } from '../core/dom.js';
import { createParagraphs } from './ui.js';

/**
 * Creates a vertical timeline: a line with a dot per entry, where the newest one glows.
 *
 * @param {Array<object>} entries - The entries, newest first. Each one has a `title` and,
 *   optionally, `date`, `place` (a company or a place, shown before the date), `text`, `status`
 *   (`latest` makes its dot glow), `tag` (a label next to the title) and `extra` (anything else
 *   to show at the end, such as a "see more" or a picture).
 * @returns {HTMLElement} The list.
 */
export default function createTimeline( entries ) {
    const items = entries.map( entry => {
        const heading = createElement( 'div', { class: 'timeline__head' },
            createElement( 'h3', null, entry.title ),
            entry.tag && createElement( 'span', { class: [ 'tag', entry.status && `tag--${ entry.status }` ] }, entry.tag )
        );

        const hasDetails = entry.date || entry.place;
        const details = hasDetails && createElement( 'p', { class: 'timeline__meta' },
            entry.place && createElement( 'span', { class: 'timeline__place' }, entry.place ),
            entry.date && createElement( 'span', { class: 'timeline__date' }, entry.date )
        );

        const text = entry.text && createElement( 'div', { class: 'timeline__text' }, createParagraphs( entry.text ) );

        return createElement( 'li', { class: [ 'timeline__item', 'reveal', entry.status && `timeline__item--${ entry.status }` ] },
            heading,
            details,
            text,
            entry.extra
        );
    } );

    return createElement( 'ol', { class: 'timeline' }, items );
}
