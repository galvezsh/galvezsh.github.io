'use strict';

import { h, paragraphs } from '../core/dom.js';
import icon from './icon.js';
import { heading, pill, pills } from './ui.js';

/**
 * The projects: name and date, description, technologies, pictures and links.
 *
 * @param {object} options
 * @param {string} options.title The heading.
 * @param {string} options.icon The heading's icon.
 * @param {Array<{name: string, date: string, content: string|Array, techs: Array, images: Array, links: Array}>} options.projects
 *   The projects, newest first.
 * @returns {HTMLElement[]} The heading and the projects.
 */
export default function projects({ title, icon: iconName, projects: items }) {
    return [
        heading(iconName, title),
        items.map(project => h('div', { class: 'container-medium project reveal' },
            h('div', { class: 'project__header' }, h('h3', null, project.name), h('h4', null, project.date)),
            paragraphs(project.content, { className: 'm0' }),
            h('div', { class: 'list-links stack' }, project.techs.map(tech =>
                h('span', { class: 'list-item' }, icon(tech.icon), h('span', null, tech.label)))),
            h('div', { class: ['images', `images--${project.images[0]?.kind ?? 'full'}`] }, project.images.map(image =>
                h('a', { href: image.src, target: '_blank', rel: 'noopener', class: 'images__link' },
                    h('img', { class: image.kind, src: image.src, alt: image.alt ?? '', loading: 'lazy' })))),
            pills(project.links.map(link => pill(link)))))
    ];
}
