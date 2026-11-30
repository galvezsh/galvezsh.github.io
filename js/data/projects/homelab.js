'use strict';

import article from './homelab.article.js';

/** The home server guide (DigitalVoid's "Homelab" document), now a project with its article. */
/**
 * @param {string} fileName - A picture's file name.
 * @returns {string} Its address.
 */
const picturePath = fileName => `/assets/projects/homelab/${ fileName }`;

export default {
    id: 'homelab',
    categories: [ 'systems' ],
    techs: [ 'linux', 'openmediavault', 'docker', 'zfs' ],
    status: 'done',
    featured: false,
    start: '2022-10',
    end: '2025-08',
    repository: null,
    links: [],
    cover: { image: picturePath( 'omv_1.webp' ) },
    gallery: [ 'omv_1', 'omv_3', 'omv_5', 'omv_6', 'omv_8', 'omv_12', 'omv_15' ]
        .map( pictureName => ( { src: picturePath( `${ pictureName }.webp` ) } ) ),
    article
};
