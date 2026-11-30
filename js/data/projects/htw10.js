'use strict';

/**
 * HTW10 (Home Theater Windows 10): a PowerShell script that turns Windows 10 Enterprise into a
 * Smart TV style home theatre PC, driven with a remote and run over SSH.
 * Texts: `js/locales/<code>/articles/htw10.js`.
 */

/** How it is run, from an administrator PowerShell in the script's folder. */
const USAGE_COMMAND = 'powershell -ExecutionPolicy Bypass -File htpc-setup.ps1 -User <user> -Password <password>';

export default {
    id: 'htw10',
    categories: [ 'scripts', 'systems' ],
    techs: [ 'powershell', 'csharp', 'windows' ],
    status: 'active',
    featured: false,
    start: '2026-11',
    end: null,
    repository: { name: 'galvezsh/HTW10' },
    links: [],
    cover: null,
    gallery: [],
    article: [
        {
            id: 'what', index: 'index.what', title: 'index.what',
            blocks: [ { text: 'content.what' } ]
        },
        {
            id: 'launcher', index: 'index.launcher', title: 'titles.launcher',
            blocks: [
                { text: 'content.launcher' },
                {
                    cards: 'launcher',
                    items: [
                        { id: 'youtube', name: 'YouTube', icon: 'youtube' },
                        { id: 'plex', name: 'Plex', icon: 'server' },
                        { id: 'twitch', name: 'Twitch', icon: 'twitch' },
                        { id: 'browser', icon: 'globe' },
                        { id: 'vpn', name: 'VPN', icon: 'lock' },
                        { id: 'system', icon: 'tools' }
                    ]
                }
            ]
        },
        {
            id: 'blocks', index: 'index.blocks', title: 'titles.blocks',
            blocks: [
                { text: 'content.blocks' },
                {
                    cards: 'blocks',
                    items: [
                        { id: 'boot', icon: 'clock' },
                        { id: 'login', icon: 'lock' },
                        { id: 'apps', icon: 'layers' },
                        { id: 'shell', icon: 'layout' },
                        { id: 'hotkey', icon: 'keyboard' },
                        { id: 'services', icon: 'cpu' },
                        { id: 'updates', icon: 'history' },
                        { id: 'privacy', icon: 'shield' },
                        { id: 'ssh', icon: 'terminal' }
                    ]
                }
            ]
        },
        {
            id: 'results', index: 'index.results', title: 'titles.results',
            blocks: [ { text: 'content.results' } ]
        },
        {
            id: 'usage', index: 'index.usage', title: 'titles.usage',
            blocks: [
                { text: 'content.usage' },
                { callout: 'requirements' },
                { code: USAGE_COMMAND, codeTitle: 'powershell' },
                {
                    commands: 'options',
                    title: 'optionsTitle',
                    items: [
                        { id: 'flex', command: '-FlexPath <path>' },
                        { id: 'handsFree', command: '-KeepHandsFree' },
                        { id: 'noSsh', command: '-NoSsh' },
                        { id: 'noDefender', command: '-NoDefender' }
                    ]
                }
            ]
        },
        {
            id: 'next', index: 'index.next', title: 'titles.next',
            blocks: [ { text: 'content.next' } ]
        }
    ]
};
