'use strict';

import { h, paragraphs, rich } from '../core/dom.js';
import { heading, pill, pills } from './ui.js';

/**
 * A titled timeline (experience, education, certifications, documents, version history).
 *
 * @param {object} options
 * @param {string} options.title The heading.
 * @param {string} options.icon The heading's icon.
 * @param {Array<{date: string, title: string, content: string|Array, link?: string, linkText?: string, linkIcon?: string}>} options.items
 *   The entries, newest first.
 * @returns {HTMLElement[]} The heading and the timeline.
 */
export default function timeline({ title, icon, items }) {
    return [
        heading(icon, title),
        h('ol', { class: 'timeline' }, items.map(item => h('li', { class: 'timeline-item reveal' },
            h('h4', null, item.date),
            h('h3', null, rich(item.title)),
            paragraphs(item.content, { className: 'm0' }),
            item.link && pills(pill({ label: item.linkText, href: item.link, icon: item.linkIcon ?? 'link' })))))
    ];
}
