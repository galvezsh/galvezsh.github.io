'use strict';

import { h } from '../core/dom.js';
import icon from './icon.js';

/**
 * Small building blocks shared by the pages.
 */

/**
 * A section heading with its icon, as every block of 2.x had.
 *
 * @param {string} iconName The icon.
 * @param {string} text The heading.
 * @param {string} [level] The heading tag (`h2` by default).
 * @returns {HTMLElement} The heading.
 */
export function heading(iconName, text, level = 'h2') {
    return h(level, { class: ['heading', level === 'h2' && 'reveal'] }, icon(iconName), h('span', null, text));
}

/**
 * A rounded link with an icon (the `.list-item` pills of 2.x).
 *
 * @param {object} options
 * @param {string} options.label The text.
 * @param {string} options.href The address; external ones and files open in a new tab.
 * @param {string} [options.icon] The icon.
 * @returns {HTMLElement} The link.
 */
export function pill({ label, href, icon: iconName }) {
    const external = /^(https?:|mailto:)/.test(href) || href.endsWith('.pdf');
    return h('a', { class: 'list-item', href, target: external ? '_blank' : null, rel: external ? 'noopener' : null },
        iconName && icon(iconName), h('span', null, label));
}

/**
 * A row of pills.
 *
 * @param {...*} children The pills.
 * @returns {HTMLElement} The row.
 */
export function pills(...children) {
    return h('div', { class: 'list-links' }, children);
}
