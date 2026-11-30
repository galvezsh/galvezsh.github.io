'use strict';

/**
 * Clean11: a PowerShell script that cleans and tunes Windows 11 IoT Enterprise LTSC 2024, block by
 * block, simulating by default and with a backup to undo it. Texts: `js/locales/<code>/articles/clean11.js`.
 */

/** How it is used, from a PowerShell console in the script's folder. */
const USAGE_COMMAND = [
    '.\\Clean11.ps1 -List',
    '.\\Clean11.ps1',
    'sudo powershell -NoProfile -ExecutionPolicy Bypass -File .\\Clean11.ps1 -Apply'
].join( '\n' );

export default {
    id: 'clean11',
    categories: [ 'scripts', 'systems' ],
    techs: [ 'powershell', 'windows' ],
    status: 'done',
    featured: false,
    start: '2026-10',
    end: '2026-10',
    repository: { name: 'galvezsh/Clean11' },
    links: [],
    cover: null,
    gallery: [],
    article: [
        {
            id: 'what', index: 'index.what', title: 'index.what',
            blocks: [ { text: 'content.what' }, { callout: 'simulation' } ]
        },
        {
            id: 'blocks', index: 'index.blocks', title: 'titles.blocks',
            blocks: [
                { text: 'content.blocks' },
                {
                    cards: 'blocks',
                    items: [
                        { id: 'telemetry', icon: 'shield' },
                        { id: 'ai', icon: 'sparkles' },
                        { id: 'oem', icon: 'cpu' },
                        { id: 'edge', icon: 'globe' },
                        { id: 'secondary', icon: 'layers' },
                        { id: 'performance', icon: 'hourglass' },
                        { id: 'shell', icon: 'palette' },
                        { id: 'cleanup', icon: 'reset' }
                    ]
                }
            ]
        },
        {
            id: 'results', index: 'index.results', title: 'titles.results',
            blocks: [ { text: 'content.results' } ]
        },
        {
            id: 'safety', index: 'index.safety', title: 'titles.safety',
            blocks: [ { text: 'content.safety' }, { checklist: 'safety' } ]
        },
        {
            id: 'usage', index: 'index.usage', title: 'titles.usage',
            blocks: [
                { text: 'content.usage' },
                { code: USAGE_COMMAND, codeTitle: 'powershell' },
                {
                    commands: 'parameters',
                    title: 'parametersTitle',
                    items: [
                        { id: 'list', command: '-List' },
                        { id: 'apply', command: '-Apply' },
                        { id: 'blocks', command: '-Blocks Telemetry,AI' },
                        { id: 'measure', command: '-Measure' },
                        { id: 'restore', command: '-Restore <state.json>' }
                    ]
                }
            ]
        },
        {
            id: 'lessons', index: 'index.lessons', title: 'titles.lessons',
            blocks: [ { text: 'content.lessons' } ]
        }
    ]
};
