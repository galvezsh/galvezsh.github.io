'use strict';

/**
 * Digital Void: this website. Texts: `projects.items.digitalvoid` (main locale) and its article in
 * `js/locales/<code>/articles/digitalvoid.js`, which also holds the version history's texts.
 */
/**
 * @param {string} fileName - A picture's file name.
 * @returns {string} Its address.
 */
const picturePath = fileName => `/assets/projects/digitalvoid/${ fileName }`;

export default {
    id: 'digitalvoid',
    categories: [ 'web' ],
    techs: [ 'html', 'css', 'javascript' ],
    status: 'active',
    featured: 3,
    start: '2022-08',
    end: null,
    repository: { name: 'galvezsh/galvezsh.github.io' },
    links: [ { id: 'site', href: '/' } ],
    cover: { image: picturePath( 'dv_4.0.0.webp' ) },
    gallery: [
        { src: picturePath( 'dv_4.0.0.webp' ) },
        { src: picturePath( 'image_1.webp' ) },
        { src: picturePath( 'dv_3.0.0.webp' ) },
        { src: picturePath( 'dv_2.0.4.webp' ) },
        { src: picturePath( 'eedg_0.3.1.webp' ) }
    ],
    article: [
        { id: 'idea', index: 'index.idea', title: 'index.idea', blocks: [ { text: 'content.idea' } ] },
        { id: 'engine', index: 'index.engine', title: 'index.engine', blocks: [ { text: 'content.engine' } ] },
        { id: 'efficient', index: 'index.efficient', title: 'index.efficient', blocks: [ { text: 'content.efficient' } ] },
        { id: 'add', index: 'index.add', title: 'index.add', blocks: [ { text: 'content.add' } ] }
    ],
    /** Versions, newest first (texts: `history.<id>`). */
    history: [
        { id: 'v4', version: '4.0.0', status: 'latest', image: picturePath( 'dv_4.0.0.webp' ) },
        { id: 'v3', version: '3.0.0', image: picturePath( 'dv_3.0.0.webp' ) },
        { id: 'v2', version: '2.0.4', image: picturePath( 'dv_2.0.4.webp' ) },
        { id: 'v031', version: '0.3.1', image: picturePath( 'eedg_0.3.1.webp' ) },
        { id: 'v0211', version: '0.2.11', image: picturePath( 'gssr_0.2.11.webp' ) },
        { id: 'v011', version: '0.1.1', image: picturePath( 'gssr_0.1.1.webp' ) },
        { id: 'v010', version: '0.1.0', image: picturePath( 'gssr_0.1.0.webp' ) }
    ]
};
