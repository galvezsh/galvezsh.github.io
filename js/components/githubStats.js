'use strict';

import { createElement } from '../core/dom.js';
import createIcon from './icon.js';
import { github } from '../data/github.js';

/**
 * A project's GitHub data (read from `js/data/github.js`): stars, forks, main language, last update
 * and commits. A private repository only says that it is private; a project without a repository
 * shows nothing on its card.
 */

/** Milliseconds in a day. */
const ONE_DAY = 86_400_000;

/**
 * Says how long ago a day was, in words ("8 days ago", "hace 8 días").
 *
 * @param {Function} translate - The translation function (for its language).
 * @param {string} day - A `YYYY-MM-DD` date.
 * @returns {string} The time in words.
 */
export function formatTimeAgo( translate, day ) {
    const daysAgo = Math.round( ( new Date( `${ day }T12:00:00` ) - Date.now() ) / ONE_DAY );
    const formatter = new Intl.RelativeTimeFormat( translate.intlLocale, { numeric: 'auto' } );

    if ( Math.abs( daysAgo ) < 30 ) {
        return formatter.format( daysAgo, 'day' );
    }

    if ( Math.abs( daysAgo ) < 365 ) {
        return formatter.format( Math.round( daysAgo / 30 ), 'month' );
    }

    return formatter.format( Math.round( daysAgo / 365 ), 'year' );
}

/**
 * Returns the GitHub data of a project's repository, if there is any.
 *
 * @param {object} project - The project.
 * @returns {object|null} The data.
 */
export function getRepositoryData( project ) {
    if ( !project.repository ) {
        return null;
    }

    return github.repositories[ project.repository.name ] ?? null;
}

/**
 * Creates the short line shown on a project card: stars, forks and last update, or "private".
 *
 * @param {object} context - The app context.
 * @param {object} project - The project.
 * @returns {HTMLElement|null} The line, or nothing.
 */
export function createGithubLine( context, project ) {
    const { translate } = context;

    if ( !project.repository ) {
        return null;
    }

    if ( project.repository.private ) {
        return createElement( 'span', { class: 'gh-line gh-line--private' }, createIcon( 'lock', { size: 14 } ), translate( 'github.private' ) );
    }

    const data = getRepositoryData( project );

    if ( !data ) {
        return null;
    }

    return createElement( 'span', { class: 'gh-line', title: github.isSample ? translate( 'github.sample' ) : null },
        createElement( 'span', { 'aria-label': translate( 'github.stars' ) }, createIcon( 'star', { size: 14 } ), String( data.stars ) ),
        createElement( 'span', { 'aria-label': translate( 'github.forks' ) }, createIcon( 'fork', { size: 14 } ), String( data.forks ) ),
        createElement( 'span', null, createIcon( 'clock', { size: 14 } ), formatTimeAgo( translate, data.pushedAt ) )
    );
}

/**
 * Creates the GitHub panel shown on a project's page.
 *
 * @param {object} context - The app context.
 * @param {object} project - The project.
 * @returns {HTMLElement} The panel.
 */
export function createGithubPanel( context, project ) {
    const { translate } = context;
    const repository = project.repository;
    const title = createElement( 'h2', { class: 'gh-panel__title' }, createIcon( 'github', { size: 18 } ), translate( 'github.title' ) );

    // No repository, or a private one: only a sentence
    if ( !repository ) {
        return createElement( 'section', { class: 'gh-panel gh-panel--empty' }, title,
            createElement( 'p', null, translate( 'github.none' ) )
        );
    }

    if ( repository.private ) {
        return createElement( 'section', { class: 'gh-panel gh-panel--empty' }, title,
            createElement( 'p', { class: 'gh-panel__private' }, createIcon( 'lock', { size: 16 } ), translate( 'github.privateLong' ) )
        );
    }

    // A public repository: its link and its figures
    const repositoryLink = createElement( 'a', {
        class: 'gh-panel__repo',
        href: `https://github.com/${ repository.name }`,
        target: '_blank',
        rel: 'noopener'
    }, repository.name, createIcon( 'external', { size: 14 } ) );

    const data = getRepositoryData( project );
    const figures = data ? createFigures( context, data ) : createElement( 'p', null, translate( 'github.noData' ) );

    const sampleNotice = github.isSample && createElement( 'p', { class: 'gh-panel__note' },
        createIcon( 'info', { size: 14 } ),
        translate( 'github.sample' )
    );

    return createElement( 'section', { class: 'gh-panel' }, title, repositoryLink, figures, sampleNotice );
}

/**
 * Creates the list of figures of the GitHub panel.
 *
 * @param {object} context - The app context.
 * @param {object} data - The repository's data.
 * @returns {HTMLElement} The list.
 */
function createFigures( context, data ) {
    const { translate } = context;

    const figures = [
        { icon: 'star', label: translate( 'github.stars' ), value: data.stars },
        { icon: 'fork', label: translate( 'github.forks' ), value: data.forks },
        { icon: 'commit', label: translate( 'github.commits' ), value: data.commits },
        { icon: 'code', label: translate( 'github.language' ), value: data.language },
        { icon: 'clock', label: translate( 'github.updated' ), value: formatTimeAgo( translate, data.pushedAt ) }
    ];

    const rows = figures.map( figure => createElement( 'div', null,
        createElement( 'dt', null, createIcon( figure.icon, { size: 15 } ), figure.label ),
        createElement( 'dd', null, String( figure.value ) )
    ) );

    return createElement( 'dl', { class: 'gh-panel__stats' }, rows );
}
