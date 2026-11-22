'use strict';

import { h } from '../core/dom.js';
import header from '../components/header.js';
import footer from '../components/footer.js';

/**
 * The frame every page shares: header, content and footer inside `<main>`, as in 2.x.
 *
 * @param {object} ctx The app context.
 * @param {string} current The current page's id in `site.nav`.
 * @param {...*} content The page's blocks.
 * @returns {HTMLElement[]} The page.
 */
export default function layout(ctx, current, ...content) {
    const [skip, top] = header(ctx, current);
    return [skip, h('main', null, top, h('div', { id: 'content', tabindex: '-1' }, content), footer(ctx))];
}

/**
 * One of the page's big blocks (`.container-big`).
 *
 * @param {string} id The block's id.
 * @param {...*} children Its content.
 * @returns {HTMLElement} The block.
 */
export function block(id, ...children) {
    return h('section', { class: 'container-big', id }, children);
}
