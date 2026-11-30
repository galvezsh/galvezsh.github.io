'use strict';

/**
 * The author's career, shown on the home page. Texts are in `home.experience.items.<id>`,
 * `home.education.items.<id>` and `home.education.certs.<id>`. Company names are the same in
 * every language, so they stay here (`company: null` when there is none to show).
 */

/** Work in software and systems, newest first. */
export const experience = [
    { id: 'e6', company: 'NTT DATA', current: true },
    { id: 'e5', company: null },
    { id: 'e2', company: 'ACRONO S.I.' },
    { id: 'e1', company: 'SOFITEC S.A.' }
];

/** Other jobs, shown together and smaller. */
export const otherJobs = [ 'e4', 'e3' ];

/** Education, newest first. */
export const education = [ 'e3', 'e2', 'e1' ];

/** Certifications, newest first, with their PDF. */
export const certifications = [
    { id: 'c4', href: '/assets/documents/ai_cert.pdf' },
    { id: 'c3', href: '/assets/documents/wordpress_2_cert.pdf' },
    { id: 'c2', href: '/assets/documents/wordpress_1_cert.pdf' },
    { id: 'c1', href: '/assets/documents/arduino_cert.pdf' }
];
