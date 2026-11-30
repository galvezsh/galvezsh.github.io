'use strict';

import { createElement } from '../core/dom.js';
import createIcon from '../components/icon.js';
import createTimeline from '../components/timeline.js';
import { createParagraphs, createSection } from '../components/ui.js';
import { experience, otherJobs } from '../data/journey.js';

/**
 * Creates the work experience section, compact: role, company, dates and one line per job, with
 * the full description behind "see more". Other jobs (outside software) go together at the end,
 * smaller.
 *
 * @param {object} context - The app context.
 * @returns {HTMLElement} The section.
 */
export default function createExperienceSection( context ) {
    const { translate } = context;
    const jobText = ( jobId, key ) => translate( `home.experience.items.${ jobId }.${ key }` );

    // Software and systems jobs, as a timeline
    const timelineEntries = experience.map( job => ( {
        title: jobText( job.id, 'role' ),
        place: getWorkplace( translate, job ),
        date: jobText( job.id, 'date' ),
        text: jobText( job.id, 'summary' ),
        status: job.current ? 'latest' : null,
        tag: job.current ? translate( 'home.experience.now' ) : null,
        extra: createSeeMore( translate, jobText( job.id, 'details' ) )
    } ) );

    // Other jobs, one line each
    const otherJobItems = otherJobs.map( jobId => createElement( 'li', null,
        createElement( 'span', { class: 'others__role' }, jobText( jobId, 'role' ) ),
        createElement( 'span', { class: 'others__meta' }, `${ jobText( jobId, 'place' ) } · ${ jobText( jobId, 'date' ) }` )
    ) );

    const otherJobsBox = createElement( 'div', { class: 'others reveal' },
        createElement( 'h3', { class: 'others__title' }, translate( 'home.experience.others' ) ),
        createElement( 'ul', null, otherJobItems )
    );

    return createSection( { id: 'experience', eyebrow: translate( 'home.experience.eyebrow' ), title: translate( 'home.experience.title' ) },
        createElement( 'div', { class: 'experience' }, createTimeline( timelineEntries ), otherJobsBox )
    );
}

/**
 * Returns where a job was: its company or, when it has none, the place written in the texts.
 *
 * @param {Function} translate - The translation function.
 * @param {{ id: string, company: string|null }} job - The job.
 * @returns {string|null} The company or place.
 */
function getWorkplace( translate, job ) {
    if ( job.company ) {
        return job.company;
    }

    const placeKey = `home.experience.items.${ job.id }.place`;

    return translate.exists( placeKey ) ? translate( placeKey ) : null;
}

/**
 * Creates a "see more" that unfolds the full description of a job.
 *
 * @param {Function} translate - The translation function.
 * @param {string|Array} details - The full description.
 * @returns {HTMLElement} The fold-out.
 */
function createSeeMore( translate, details ) {
    return createElement( 'details', { class: 'more' },
        createElement( 'summary', null, translate( 'home.experience.more' ), createIcon( 'chevronDown', { size: 16 } ) ),
        createElement( 'div', { class: 'more__body' }, createParagraphs( details ) )
    );
}
