'use strict';

import digitalvoid from './digitalvoid.js';
import kinobu from './kinobu.js';
import homelab from './homelab.js';
import omve from './omve.js';
import rickandmortydb from './rickandmortydb.js';
import notifier from './notifier.js';
import htw10 from './htw10.js';
import clean11 from './clean11.js';

/**
 * Every project. To add one: a file `js/data/projects/<id>.js` (copy one of these), an import and
 * an entry below, its texts in `projects.items.<id>` and, if it has an article, its texts in
 * `js/locales/<code>/articles/<id>.js`. Pictures go in `assets/projects/<id>/`.
 *
 * Fields: `categories` and `techs` (ids from `catalog.js`), `status`, `featured` (its position
 * among the home page's featured projects: 1, 2, 3...; the most worked-on, not the newest, or
 * false), `start`/`end` (`YYYY-MM`, `end: null` while it goes on), `repository` (`{ name, private }`
 * on GitHub, or null), `links` (`{ id, href }`, label `projects.links.<id>`), `cover`
 * (`{ image }`, `{ phones: [...] }`, `{ drawn: 'kinobu' }` or null for a generic drawn one), `gallery`, `article`, `history`.
 */
const allProjects = [ digitalvoid, kinobu, omve, homelab, rickandmortydb, notifier, htw10, clean11 ];

/**
 * Compares two projects to order them newest first: those still going on first, then by the
 * date they ended and by the date they started.
 *
 * @param {object} firstProject - A project.
 * @param {object} secondProject - Another project.
 * @returns {number} Negative when the first goes before, positive when after.
 */
export function compareNewestFirst( firstProject, secondProject ) {
    const firstEnd = firstProject.end ?? '9999';
    const secondEnd = secondProject.end ?? '9999';

    return secondEnd.localeCompare( firstEnd ) || secondProject.start.localeCompare( firstProject.start );
}

/** All the projects, newest first. */
export const projects = [ ...allProjects ].sort( compareNewestFirst );

/** The featured projects of the home page, in the order of their `featured` field. */
export const featuredProjects = projects
    .filter( project => project.featured )
    .sort( ( firstProject, secondProject ) => firstProject.featured - secondProject.featured );

/**
 * Finds a project by its id.
 *
 * @param {string|null} projectId - The project's id.
 * @returns {object|undefined} The project, or nothing.
 */
export function findProject( projectId ) {
    return projects.find( project => project.id === projectId );
}
