'use strict';

import { h, paragraphs } from '../core/dom.js';

/**
 * The 404 page (GitHub Pages serves `404.html` for every missing path): centred, without the
 * header and footer, as in 2.x.
 */
export default {
    title: t => t('notFound.title'),

    /**
     * @param {object} ctx The app context.
     * @returns {HTMLElement[]} The page.
     */
    render(ctx) {
        return [h('main', { class: 'error-container', id: 'content' },
            h('h1', null, 'Error 404'),
            paragraphs(ctx.t('notFound.text')))];
    }
};
