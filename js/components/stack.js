'use strict';

import { h } from '../core/dom.js';
import { heading } from './ui.js';

/**
 * The tech stack: a card per group, each with its technologies, logo and a short description.
 *
 * @param {object} options
 * @param {string} options.title The heading.
 * @param {string} options.icon The heading's icon.
 * @param {Array<{icon: string, title: string, items: Array<{image: string, name: string, text: string}>}>} options.groups
 *   The groups.
 * @returns {HTMLElement[]} The heading and the cards.
 */
export default function stack({ title, icon, groups }) {
    return [
        heading(icon, title),
        h('div', { class: 'tech-stack' }, groups.map(group => h('div', { class: 'stack-node reveal' },
            heading(group.icon, group.title, 'h3'),
            h('ul', null, group.items.map(item => h('li', null,
                h('img', { class: 'stack-item-img', src: `/resources/images/techstack/${item.image}`, alt: '', width: 32, height: 32 }),
                h('div', null, h('h4', null, item.name), h('span', null, item.text))))))))
    ];
}
