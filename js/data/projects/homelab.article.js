'use strict';

/**
 * The article of the "homelab" project: a shorter, plainer rewrite (2026-11-30) of DigitalVoid's
 * home server guide. Texts: `js/locales/<code>/articles/homelab.js`.
 * Blocks: `{ text }`, `{ image, alt }`, `{ video }` (a YouTube id).
 */
/**
 * @param {string} fileName - A picture's file name.
 * @returns {string} Its address.
 */
const picturePath = fileName => `/assets/projects/homelab/${ fileName }`;

export default [
    { id: 'intro', index: 'index.intro', title: 'index.intro', blocks: [ { text: 'content.intro' } ] },
    { id: 'buy-or-build', index: 'index.buyOrBuild', title: 'titles.buyOrBuild', blocks: [ { text: 'content.buyOrBuild' } ] },
    { id: 'money', index: 'index.money', title: 'titles.money', blocks: [ { text: 'content.money' } ] },
    {
        id: 'nobody-tells-you', index: 'index.nobody', title: 'titles.nobody',
        blocks: [ { text: 'content.nobody' } ],
        sections: [
            {
                id: 'hard-drives', index: 'index.drives', title: 'titles.drives',
                blocks: [ { text: 'content.drives' }, { image: picturePath( 'diagram-cmr-smr.{lang}.svg' ), alt: 'alt.cmrSmr' }, { text: 'content.drives2' } ]
            },
            {
                id: 'ssd', index: 'index.ssd', title: 'titles.ssd',
                blocks: [ { text: 'content.ssd' }, { video: '4NAxa6s4LdA' } ]
            },
            {
                id: 'motherboard-lanes', index: 'index.lanes', title: 'titles.lanes',
                blocks: [ { text: 'content.lanes' } ]
            }
        ]
    },
    {
        id: 'my-server', index: 'index.myServer', title: 'titles.myServer',
        blocks: [ { text: 'content.myServer' } ],
        sections: [
            { id: 'board-cpu', index: 'index.boardCpu', title: 'titles.boardCpu', blocks: [ { text: 'content.boardCpu' }, { text: 'content.whyIntel' } ] },
            { id: 'ram-power', index: 'index.ramPower', title: 'titles.ramPower', blocks: [ { text: 'content.ramPower' } ] },
            { id: 'storage', index: 'index.storage', title: 'titles.storage', blocks: [ { text: 'content.storage' }, { image: picturePath( 'diagram-storage.{lang}.svg' ), alt: 'alt.storage' } ] },
            { id: 'case', index: 'index.case', title: 'titles.case', blocks: [ { text: 'content.case' } ] }
        ]
    },
    {
        id: 'software', index: 'index.software', title: 'titles.software',
        blocks: [ { text: 'content.software' } ],
        sections: [
            { id: 'setup', index: 'index.setup', title: 'titles.setup', blocks: [ { text: 'content.setup' }, { image: picturePath( 'omv_1.webp' ), alt: 'alt.plugins' } ] },
            { id: 'zfs', index: 'index.zfs', title: 'titles.zfs', blocks: [ { text: 'content.zfs' }, { image: picturePath( 'diagram-raid10.{lang}.svg' ), alt: 'alt.raid10' }, { text: 'content.zfs2' } ] },
            { id: 'permissions', index: 'index.permissions', title: 'titles.permissions', blocks: [ { text: 'content.permissions' }, { image: picturePath( 'omv_5.webp' ), alt: 'alt.acl' } ] },
            { id: 'docker', index: 'index.docker', title: 'titles.docker', blocks: [ { text: 'content.docker' }, { image: picturePath( 'omv_6.webp' ), alt: 'alt.docker' } ] },
            { id: 'vms', index: 'index.vms', title: 'titles.vms', blocks: [ { text: 'content.vms' }, { image: picturePath( 'omv_12.webp' ), alt: 'alt.kvm' }, { text: 'content.vms2' } ] }
        ]
    },
    { id: 'conclusion', index: 'index.conclusion', title: 'titles.conclusion', blocks: [ { text: 'content.conclusion' } ] }
];
