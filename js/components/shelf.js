'use strict';

import { h, rich } from '../core/dom.js';
import { heading } from './ui.js';

/**
 * A shelf of short entries, each with a button that opens the full detail in the modal window.
 *
 * @param {object} ctx The app context (for the modal).
 * @param {object} options
 * @param {string} options.title The heading.
 * @param {string} options.icon The heading's icon.
 * @param {Array<{title: string, summary: string, detail: string|Array, more: string}>} options.items The entries.
 * @returns {HTMLElement[]} The heading and the entries.
 */
export default function shelf(ctx, { title, icon, items }) {
    return [
        heading(icon, title),
        items.map(item => h('div', { class: 'container-small reveal' },
            h('h3', null, item.title),
            h('p', { class: 'm0' }, rich(item.summary)),
            h('button', { class: 'primary small', type: 'button', onClick: () => ctx.modal.info(item.title, item.detail) }, item.more)))
    ];
}
