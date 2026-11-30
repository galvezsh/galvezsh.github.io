'use strict';

import { createElement } from '../core/dom.js';
import createProjectCover from './projectCover.js';
import { createGithubLine } from './githubStats.js';
import { createChip, createTechChip, formatPeriod } from './ui.js';
import { techs } from '../data/catalog.js';

/** How many technologies a card shows before "+n". */
const MAXIMUM_TECHS_ON_CARD = 4;

/**
 * Creates a project's card for the lists: the whole card links to the project's page.
 *
 * @param {object} context - The app context.
 * @param {object} project - The project.
 * @returns {HTMLElement} The card.
 */
export default function createProjectCard( context, project ) {
    const { translate } = context;
    const projectText = key => translate( `projects.items.${ project.id }.${ key }` );

    // Categories and status
    const labels = createElement( 'div', { class: 'project-card__meta' },
        project.categories.map( categoryId => createChip( translate( `projects.categories.${ categoryId }` ) ) ),
        createStatusChip( context, project.status )
    );

    // The first technologies, and how many more there are
    const hiddenTechCount = project.techs.length - MAXIMUM_TECHS_ON_CARD;
    const technologies = createElement( 'div', { class: 'project-card__techs' },
        project.techs.slice( 0, MAXIMUM_TECHS_ON_CARD ).map( techId => createTechChip( techs[ techId ] ) ),
        hiddenTechCount > 0 && createChip( `+${ hiddenTechCount }`, { variant: 'outline' } )
    );

    // Bottom line: period and GitHub data
    const bottomLine = createElement( 'div', { class: 'project-card__footer' },
        createElement( 'span', { class: 'project-card__period' }, formatPeriod( translate, project ) ),
        createGithubLine( context, project )
    );

    const body = createElement( 'div', { class: 'project-card__body' },
        labels,
        createElement( 'h3', { class: 'project-card__title' }, projectText( 'name' ) ),
        createElement( 'p', { class: 'project-card__text' }, projectText( 'tagline' ) ),
        technologies,
        bottomLine
    );

    const link = createElement( 'a', { class: 'project-card__link', href: `/projects/?id=${ project.id }` },
        createProjectCover( context, project ),
        body
    );

    return createElement( 'article', { class: 'project-card reveal', dataset: { id: project.id } }, link );
}

/**
 * Creates the chip of a project's status, with a coloured dot.
 *
 * @param {object} context - The app context.
 * @param {string} status - A status from `catalog.js` (`active`, `done`...).
 * @returns {HTMLElement} The chip.
 */
export function createStatusChip( context, status ) {
    return createElement( 'span', { class: [ 'chip', 'chip--status', `chip--${ status }` ] },
        createElement( 'span', { class: 'chip__dot', 'aria-hidden': 'true' } ),
        context.translate( `projects.statuses.${ status }` )
    );
}
