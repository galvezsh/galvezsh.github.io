'use strict';

import { h, paragraphs } from '../core/dom.js';

/**
 * A long document: its title, an index (nested, with links to every section) and the article.
 * Sections come from `js/data/docs/<id>.js`; their texts from `docs.<id>.<key>`.
 *
 * Blocks of a section: `{ text }` (paragraphs), `{ image, alt }` and `{ video }` (a YouTube id,
 * embedded from youtube-nocookie.com).
 *
 * @param {object} ctx The app context.
 * @param {object} doc The document's data.
 * @returns {HTMLElement[]} The title and the document.
 */
export default function documentView(ctx, doc) {
    const { t } = ctx;
    const text = key => t(`docs.${doc.id}.${key}`);

    /**
     * The index, nested like the sections.
     *
     * @param {object[]} sections The sections.
     * @returns {HTMLElement} The list.
     */
    const index = sections => h('ol', null, sections.filter(section => section.index).map(section => h('li', null,
        h('a', { href: `#${section.id}` }, text(section.index)),
        section.sections && index(section.sections))));

    /**
     * One block of content.
     *
     * @param {object} block The block.
     * @returns {HTMLElement|HTMLElement[]} Its elements.
     */
    const block = item => {
        if (item.text) return paragraphs(text(item.text));
        if (item.image) return h('img', { class: 'full', src: item.image, alt: text(item.alt), loading: 'lazy', referrerpolicy: 'no-referrer' });
        return h('div', { class: 'yt-video' }, h('iframe', {
            src: `https://www.youtube-nocookie.com/embed/${item.video}`,
            title: 'YouTube', loading: 'lazy', allow: 'picture-in-picture; fullscreen', allowfullscreen: true
        }));
    };

    /**
     * A section with its own sections inside.
     *
     * @param {object} section The section.
     * @param {number} depth 0 for the top level.
     * @returns {HTMLElement} The section.
     */
    const render = (section, depth) => h('section', { class: [depth ? 'container-medium' : 'container-big', 'reveal'], id: section.id },
        h(depth ? 'h4' : 'h3', null, text(section.title)),
        section.blocks.map(block),
        section.sections?.map(child => render(child, depth + 1)));

    return [
        h('h2', { class: 'document__title' }, text('title')),
        h('div', { class: 'document' },
            h('aside', null, h('h3', null, t('docs.index')), index(doc.sections)),
            h('article', null, doc.sections.map(section => render(section, 0))))
    ];
}
