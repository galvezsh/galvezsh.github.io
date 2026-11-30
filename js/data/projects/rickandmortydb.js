'use strict';

/** Rick and Morty DB: an Android app over the show's public API. */
/**
 * @param {number} screenNumber - The screenshot's number.
 * @returns {string} Its address.
 */
const screenshotPath = screenNumber => `/assets/projects/rickandmortydb/image_${ screenNumber }.webp`;

export default {
    id: 'rickandmortydb',
    categories: [ 'android' ],
    techs: [ 'kotlin', 'compose', 'hilt', 'retrofit', 'paging', 'android' ],
    status: 'done',
    featured: false,
    start: '2025-05',
    end: '2025-06',
    repository: { name: 'galvezsh/RickAndMortyDB' },
    links: [],
    cover: { phones: [ 1, 3, 5 ].map( screenshotPath ) },
    gallery: [ 1, 2, 3, 4, 5, 6, 7, 8 ].map( screenNumber => ( { src: screenshotPath( screenNumber ), kind: 'phone' } ) ),
    article: [
        { id: 'what', index: 'index.what', title: 'index.what', blocks: [ { callout: 'demo' }, { text: 'content.what' } ] },
        { id: 'architecture', index: 'index.architecture', title: 'index.architecture', blocks: [ { text: 'content.architecture' } ] }
    ]
};
