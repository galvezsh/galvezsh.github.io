'use strict';

/**
 * Facts about the site and its author, kept in one place. `name` is the site's brand: changing it
 * here changes it everywhere (header, footer, titles).
 */
const githubUser = 'galvezsh';
const github = `https://github.com/${ githubUser }`;

export const site = {
    name: 'Digital Void',
    version: '4.0.0',
    author: 'Alberto Gálvez',
    handle: 'agalvezsh',
    storageKey: 'digitalvoid',

    /** The GitHub account whose repositories the projects read their live data from. */
    githubUser,

    /** The navigation bar: the label is `header.<id>`; `page` matches `<body data-page>`. */
    navigation: [
        { id: 'home', href: '/', page: 'home' },
        { id: 'projects', href: '/projects/', page: 'projects' },
        { id: 'contact', href: '/contact/', page: 'contact' }
    ],

    links: {
        github,
        linkedin: 'https://www.linkedin.com/in/alberto-galvez-gandullo/',
        email: 'mailto:agalvezsh@gmail.com',
        youtube: 'https://www.youtube.com/@agalvezsh',
        twitch: 'https://www.twitch.tv/galvezsh',
        instagram: 'https://www.instagram.com/agalvezsh/',
        repository: `${github}/galvezsh.github.io`
    },

    /** The footer's social links (`linkKey` is the address's name in `links`). */
    social: [
        { icon: 'github', label: 'GitHub', linkKey: 'github' },
        { icon: 'linkedin', label: 'LinkedIn', linkKey: 'linkedin' },
        { icon: 'youtube', label: 'YouTube', linkKey: 'youtube' },
        { icon: 'twitch', label: 'Twitch', linkKey: 'twitch' },
        { icon: 'instagram', label: 'Instagram', linkKey: 'instagram' }
    ]
};
