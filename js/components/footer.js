'use strict';

import { h } from '../core/dom.js';
import icon from './icon.js';

/**
 * The bottom of every page: the site's name and year, and the social links.
 *
 * @param {object} ctx The app context.
 * @returns {HTMLElement} The footer.
 */
export default function footer(ctx) {
    const { t, site } = ctx;

    return h('footer', { class: 'footer' },
        h('span', null, `© ${t('site.name')} - ${new Date().getFullYear()}`),
        h('ul', null, site.social.map(link => h('li', null,
            h('a', { href: link.href, target: '_blank', rel: 'noopener noreferrer', 'aria-label': link.label, title: link.label }, icon(link.icon))))));
}
