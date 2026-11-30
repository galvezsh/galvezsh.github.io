'use strict';

import { createElement } from '../core/dom.js';
import createIcon from '../components/icon.js';
import createTimeline from '../components/timeline.js';
import { createSection } from '../components/ui.js';
import { certifications, education } from '../data/journey.js';

/**
 * Creates the education section: studies (a short timeline) and certifications (a list with
 * their PDF), side by side.
 *
 * @param {object} context - The app context.
 * @returns {HTMLElement} The section.
 */
export default function createEducationSection( context ) {
    const { translate } = context;

    return createSection( { id: 'education', eyebrow: translate( 'home.education.eyebrow' ), title: translate( 'home.education.title' ) },
        createElement( 'div', { class: 'education' },
            createStudies( translate ),
            createCertifications( translate )
        )
    );
}

/**
 * Creates the studies column.
 *
 * @param {Function} translate - The translation function.
 * @returns {HTMLElement} The column.
 */
function createStudies( translate ) {
    const studyText = ( studyId, key ) => translate( `home.education.items.${ studyId }.${ key }` );

    const timelineEntries = education.map( studyId => ( {
        title: studyText( studyId, 'name' ),
        date: studyText( studyId, 'date' ),
        text: studyText( studyId, 'summary' )
    } ) );

    return createElement( 'section', { 'aria-labelledby': 'studies-title' },
        createElement( 'h3', { id: 'studies-title', class: 'education__title reveal' }, createIcon( 'graduation', { size: 20 } ), translate( 'home.education.studies' ) ),
        createTimeline( timelineEntries )
    );
}

/**
 * Creates the certifications column: each one with its name, who gave it and a button to its PDF.
 *
 * @param {Function} translate - The translation function.
 * @returns {HTMLElement} The column.
 */
function createCertifications( translate ) {
    const certificateItems = certifications.map( certificate => {
        const certificateText = key => translate( `home.education.certItems.${ certificate.id }.${ key }` );

        const pdfButton = createElement( 'a', {
            class: 'icon-button',
            href: certificate.href,
            target: '_blank',
            rel: 'noopener',
            'aria-label': `${ translate( 'home.education.see' ) }: ${ certificateText( 'title' ) }`,
            title: translate( 'home.education.see' )
        }, createIcon( 'fileDown', { size: 18 } ) );

        return createElement( 'li', { class: 'certs__item reveal' },
            createElement( 'div', null,
                createElement( 'p', { class: 'certs__name' }, certificateText( 'title' ) ),
                createElement( 'p', { class: 'certs__meta' }, certificateText( 'subtitle' ) )
            ),
            pdfButton
        );
    } );

    return createElement( 'section', { 'aria-labelledby': 'certs-title' },
        createElement( 'h3', { id: 'certs-title', class: 'education__title reveal' }, createIcon( 'certificate', { size: 20 } ), translate( 'home.education.certs' ) ),
        createElement( 'ul', { class: 'certs' }, certificateItems )
    );
}
