'use strict';

import { github as snapshot } from '../data/github.js';
import { site } from '../data/site.js';

/**
 * The live GitHub data of the projects, read from GitHub's public API by the visitor's browser
 * (no token: the data is public).
 *
 * - One call brings every repository of the account (stars, forks, language, last push); the
 *   projects list and the home page make it.
 * - One more call counts the commits of a single repository; a project's page makes it.
 * - Every answer is kept in the browser for an hour, so moving around the site or coming back
 *   soon does not call GitHub again (GitHub allows 60 calls per hour to each visitor).
 * - Until an answer arrives, or if GitHub cannot be reached, the snapshot in `js/data/github.js`
 *   is used, so the numbers are never missing.
 *
 * Components ask for the data with `getRepositoryData` and listen with `onGithubDataChange` to
 * redraw themselves when fresher data arrives.
 */

const API_ADDRESS = 'https://api.github.com';

/** Where the answers are kept in the browser, and for how long they are trusted. */
export const CACHE_KEY = 'digitalvoid-github';
const CACHE_LIFETIME = 60 * 60 * 1000;

/** The live data: `{ listSavedAt, repositories: { name: data }, commits: { name: { count, savedAt } } }`. */
let liveData = readCache();

/** Requests in progress, so the same thing is never asked twice at once. */
let listRequest = null;
const commitRequests = new Map();

/** Functions to call when new data arrives. */
const listeners = new Set();

/**
 * Returns the best GitHub data known for a repository: the live data when there is some, the
 * snapshot otherwise.
 *
 * @param {string} repositoryName - The repository, such as `galvezsh/OMVE`.
 * @returns {object|null} `{ stars, forks, language, pushedAt, commits }`, or nothing.
 */
export function getRepositoryData( repositoryName ) {
    const key = repositoryName.toLowerCase();
    const snapshotData = findInSnapshot( key );
    const liveRepository = liveData.repositories[ key ];
    const liveCommits = liveData.commits[ key ]?.count;

    if ( !snapshotData && !liveRepository ) {
        return null;
    }

    return {
        ...snapshotData,
        ...liveRepository,
        ...( liveCommits !== undefined ? { commits: liveCommits } : {} )
    };
}

/**
 * Tells whether the numbers shown are sample data (only true before any real data exists).
 *
 * @returns {boolean} True when they are sample data.
 */
export function isSampleData() {
    return snapshot.isSample && Object.keys( liveData.repositories ).length === 0;
}

/**
 * Registers a function to call whenever fresher data arrives.
 *
 * @param {() => void} listener - The function.
 * @returns {() => void} A function that removes it again.
 */
export function onGithubDataChange( listener ) {
    listeners.add( listener );

    return () => listeners.delete( listener );
}

/**
 * Brings the data of every repository of the account, unless the kept answer is still fresh.
 * Errors are not shown: the snapshot stays.
 *
 * @returns {Promise<void>} Resolves when done (or when nothing had to be done).
 */
export function refreshRepositoryList() {
    if ( isFresh( liveData.listSavedAt ) ) {
        return Promise.resolve();
    }

    listRequest ??= fetchJson( `${ API_ADDRESS }/users/${ site.githubUser }/repos?per_page=100` )
        .then( repositories => {
            const byName = {};

            for ( const repository of repositories ) {
                byName[ repository.full_name.toLowerCase() ] = {
                    stars: repository.stargazers_count,
                    forks: repository.forks_count,
                    language: repository.language ?? '—',
                    pushedAt: repository.pushed_at.slice( 0, 10 )
                };
            }

            liveData.repositories = byName;
            liveData.listSavedAt = Date.now();
            saveAndNotify();
        } )
        .catch( error => console.info( '[github] Using the saved data:', error.message ) )
        .finally( () => {
            listRequest = null;
        } );

    return listRequest;
}

/**
 * Counts the commits of one repository (on its default branch), unless the kept answer is still
 * fresh. GitHub does not give the number directly: asking for one commit per page, the link to
 * the last page tells how many pages, that is, how many commits there are.
 *
 * @param {string} repositoryName - The repository, such as `galvezsh/OMVE`.
 * @returns {Promise<void>} Resolves when done.
 */
export function refreshCommitCount( repositoryName ) {
    const key = repositoryName.toLowerCase();

    if ( isFresh( liveData.commits[ key ]?.savedAt ) || commitRequests.has( key ) ) {
        return commitRequests.get( key ) ?? Promise.resolve();
    }

    const request = fetch( `${ API_ADDRESS }/repos/${ repositoryName }/commits?per_page=1` )
        .then( async response => {
            if ( !response.ok ) {
                throw new Error( `GitHub answered ${ response.status }` );
            }

            const lastPage = response.headers.get( 'Link' )?.match( /[?&]page=(\d+)>; rel="last"/ );
            const count = lastPage ? Number( lastPage[ 1 ] ) : ( await response.json() ).length;

            liveData.commits[ key ] = { count, savedAt: Date.now() };
            saveAndNotify();
        } )
        .catch( error => console.info( '[github] Using the saved commit count:', error.message ) )
        .finally( () => commitRequests.delete( key ) );

    commitRequests.set( key, request );

    return request;
}

/**
 * Finds a repository in the snapshot, whatever the letter case.
 *
 * @param {string} lowerCaseName - The repository's name in lower case.
 * @returns {object|undefined} Its data.
 */
function findInSnapshot( lowerCaseName ) {
    const entry = Object.entries( snapshot.repositories ).find( ( [ name ] ) => name.toLowerCase() === lowerCaseName );

    return entry?.[ 1 ];
}

/**
 * Asks GitHub for some JSON.
 *
 * @param {string} address - The API address.
 * @returns {Promise<*>} The answer.
 */
async function fetchJson( address ) {
    const response = await fetch( address );

    if ( !response.ok ) {
        throw new Error( `GitHub answered ${ response.status }` );
    }

    return response.json();
}

/**
 * Tells whether something saved at a given time is still fresh.
 *
 * @param {number|undefined} savedAt - When it was saved (milliseconds), or nothing.
 * @returns {boolean} True when it is younger than an hour.
 */
function isFresh( savedAt ) {
    return Boolean( savedAt ) && Date.now() - savedAt < CACHE_LIFETIME;
}

/** Keeps the live data in the browser and tells the listeners. */
function saveAndNotify() {
    try {
        localStorage.setItem( CACHE_KEY, JSON.stringify( liveData ) );
    } catch {
        // Storage is blocked: the data lasts until the page is closed.
    }

    for ( const listener of [ ...listeners ] ) {
        listener();
    }
}

/**
 * Reads the live data kept in the browser.
 *
 * @returns {object} The data, or an empty one.
 */
function readCache() {
    const empty = { listSavedAt: 0, repositories: {}, commits: {} };

    try {
        const saved = JSON.parse( localStorage.getItem( CACHE_KEY ) ?? 'null' );

        return saved && typeof saved === 'object' ? { ...empty, ...saved } : empty;
    } catch {
        return empty;
    }
}
