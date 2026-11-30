'use strict';

/**
 * The article of the "kinobu" project: Kinobu's own website, inside the portfolio. Texts:
 * `js/locales/<code>/articles/kinobu.js`.
 *
 * Besides `{ text }`, it uses the richer blocks of `js/components/articleBlocks.js`: cards,
 * checklists, a notice, a code box, a list of commands, release timelines and the theme picker.
 */

/** Where Kinobu is installed from (the repository is private for now). */
const INSTALL_COMMAND = [
    'git clone https://github.com/galvezsh/Kinobu.git kinobu',
    'cd kinobu',
    'bash kinobu.sh --install'
].join( '\n' );

export default [
    {
        id: 'what', index: 'index.what', title: 'titles.what',
        blocks: [
            { text: 'what.motto' },
            { text: 'what.lead' }
        ]
    },
    {
        id: 'why', index: 'index.why', title: 'index.why',
        blocks: [ { text: 'why' } ]
    },
    {
        id: 'name', index: 'index.name', title: 'index.name',
        blocks: [ { text: 'name' } ]
    },
    {
        id: 'origin', index: 'index.origin', title: 'titles.origin',
        blocks: [
            { text: 'origin.lead' },
            {
                cards: 'origin',
                subtitle: 'period',
                items: [
                    { id: 'orkestr', name: 'Orkestr OS', icon: 'sprout' },
                    { id: 'kinobu', name: 'Kinobu', icon: 'leaf' }
                ]
            },
            { checklist: 'origin.reasons', title: 'origin.reasonsTitle' }
        ]
    },
    {
        id: 'features', index: 'index.features', title: 'titles.features',
        blocks: [
            { text: 'features.lead' },
            {
                cards: 'features',
                items: [
                    { id: 'desktop', icon: 'keyboard' },
                    { id: 'agents', icon: 'sparkles' },
                    { id: 'voice', icon: 'mic' },
                    { id: 'look', icon: 'palette' },
                    { id: 'guided', icon: 'listCheck' },
                    { id: 'safe', icon: 'shield' }
                ]
            }
        ]
    },
    {
        id: 'apps', index: 'index.apps', title: 'titles.apps',
        blocks: [
            { text: 'apps.lead' },
            {
                cards: 'apps',
                subtitle: 'role',
                items: [
                    { id: 'sprout', name: 'Sprout', icon: 'sprout' },
                    { id: 'trail', name: 'Trail', icon: 'map', keys: [ 'Super', 'K' ] },
                    { id: 'willow', name: 'Willow', icon: 'mic', keys: [ 'Super', 'Shift', 'Space' ] },
                    { id: 'seasons', name: 'Seasons', icon: 'leaf' },
                    { id: 'echo', name: 'Echo', icon: 'bell' },
                    { id: 'gate', name: 'Gate', icon: 'lock' }
                ]
            }
        ]
    },
    {
        id: 'customisation', index: 'index.customisation', title: 'titles.customisation',
        blocks: [
            { text: 'customisation.lead' },
            { themePicker: true },
            { text: 'customisation.note' }
        ]
    },
    {
        id: 'install', index: 'index.install', title: 'titles.install',
        blocks: [
            { text: 'install.lead' },
            { checklist: 'install.requirements', title: 'install.requirementsTitle' },
            { callout: 'install.warning' },
            { code: INSTALL_COMMAND, codeTitle: 'bash' },
            {
                commands: 'install.commands',
                title: 'install.commandsTitle',
                items: [
                    { id: 'check', command: 'bash kinobu.sh --check' },
                    { id: 'install', command: 'bash kinobu.sh --install' },
                    { id: 'update', command: 'bash kinobu.sh --update' },
                    { id: 'manual', command: 'bash kinobu.sh --manual' },
                    { id: 'user', command: 'kinobu --user' }
                ]
            }
        ]
    },
    {
        id: 'releases', index: 'index.releases', title: 'titles.releases',
        blocks: [
            { text: 'releases.lead' },
            {
                timelines: [
                    {
                        id: 'kinobu', title: 'releases.kinobuTitle', icon: 'leaf',
                        releases: [
                            { id: 'v04', version: '0.4', status: 'next' },
                            { id: 'v033', version: '0.3.3', date: '2026-11-26', status: 'latest' },
                            { id: 'v031', version: '0.3.1', date: '2026-11-21' },
                            { id: 'v03', version: '0.3', date: '2026-11-19' },
                            { id: 'v02', version: '0.2', date: '2026-11-18' },
                            { id: 'v01', version: '0.1', date: '2026-11-17' }
                        ]
                    },
                    {
                        id: 'orkestr', title: 'releases.orkestrTitle', icon: 'sprout',
                        releases: [
                            { id: 'o05', version: '0.5.0', date: '2026-11-11', status: 'unreleased' },
                            { id: 'o04', version: '0.4.0', date: '2026-11-10' },
                            { id: 'o03', version: '0.3.0', date: '2026-11-08' },
                            { id: 'o02', version: '0.2.0', date: '2026-11-07' },
                            { id: 'o01', version: '0.1.0', date: '2026-11-02' }
                        ]
                    }
                ]
            }
        ]
    },
    {
        id: 'inside', index: 'index.inside', title: 'titles.inside',
        blocks: [ { text: 'inside' } ]
    }
];
