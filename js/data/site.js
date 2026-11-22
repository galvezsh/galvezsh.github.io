'use strict';

/**
 * Facts about the site and its author, kept in one place (in 2.x they lived inside `engine.js`).
 */
const github = 'https://github.com/galvezsh';

export const site = {
    version: 'v3.0.0 (2026.11.22)',
    developers: 'Alberto Gálvez (galvezsh)',
    storageKey: 'digitalvoid',

    /** The navigation bar: the label is `header.<id>`. */
    nav: [
        { id: 'home', href: '/home/' },
        { id: 'documents', href: '/documents/' },
        { id: 'about', href: '/about/' }
    ],

    /** The footer's social links (Discord had no address in 2.x, so it is left out). */
    social: [
        { icon: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@agalvezsh' },
        { icon: 'twitch', label: 'Twitch', href: 'https://www.twitch.tv/galvezsh' },
        { icon: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/agalvezsh/' },
        { icon: 'github', label: 'GitHub', href: github },
        { icon: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/alberto-galvez-gandullo/' }
    ],

    links: {
        github,
        linkedin: 'https://www.linkedin.com/in/alberto-galvez-gandullo/',
        email: 'mailto:agalvezsh@gmail.com',
        cvMultiplatform: '/resources/documents/cv_multiplatform.pdf',
        cvBackend: '/resources/documents/cv_backend.pdf'
    }
};
