'use strict';

/**
 * OMVE (Open Media Virtual Environment): turns a clean OpenMediaVault 8 into a complete, hardened
 * home server from one profile file. Repository not published yet (1.0 is close): no link.
 */
export default {
    id: 'omve',
    categories: [ 'scripts', 'systems' ],
    techs: [ 'bash', 'python', 'php', 'yaml', 'openmediavault', 'zfs', 'docker', 'kvm' ],
    status: 'active',
    featured: 2,
    start: '2026-11',
    end: null,
    repository: { name: 'galvezsh/OMVE', private: true },
    links: [],
    cover: { image: '/assets/projects/omve/cover.webp' },
    gallery: [],
    article: [
        { id: 'what', index: 'index.what', title: 'index.what', blocks: [ { text: 'content.what' } ] },
        { id: 'why', index: 'index.why', title: 'titles.why', blocks: [ { text: 'content.why' } ] },
        { id: 'blocks', index: 'index.blocks', title: 'titles.blocks', blocks: [ { text: 'content.blocks' } ] },
        { id: 'spytower', index: 'index.spytower', title: 'index.spytower', blocks: [ { text: 'content.spytower' } ] },
        { id: 'status', index: 'index.status', title: 'index.status', blocks: [ { text: 'content.status' } ] }
    ]
};
