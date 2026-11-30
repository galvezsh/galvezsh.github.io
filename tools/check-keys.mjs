// Checks that every text the data files name exists in Spanish: projects (and their articles),
// categories, statuses, technologies, career, facts, stack, strengths, soft skills and "open to".
// Needs only Node: `node tools/check-keys.mjs`. Exits with 1 when a text is missing.
'use strict';

import spanishTexts from '../js/locales/es/main.js';
import { projects } from '../js/data/projects/index.js';
import { categories, statuses, techs } from '../js/data/catalog.js';
import { experience, otherJobs, education, certifications } from '../js/data/journey.js';
import { facts, knowledge, strengths, softSkills, openTo } from '../js/data/profile.js';
import { stack } from '../js/data/stack.js';

const problems = [];

/**
 * Reads a dotted path in an object.
 *
 * @param {object} object - The object.
 * @param {string} path - A path such as `home.hero.title`.
 * @returns {*} The value, or `undefined`.
 */
function readPath( object, path ) {
    return path.split( '.' ).reduce( ( currentValue, part ) => currentValue?.[ part ], object );
}

/**
 * Notes a problem when a text does not exist.
 *
 * @param {object} texts - Where to look.
 * @param {string} path - The text's path.
 * @param {string} where - Who needs it (for the message).
 */
function requireText( texts, path, where ) {
    if ( readPath( texts, path ) === undefined ) {
        problems.push( `${ where }: ${ path }` );
    }
}

/**
 * Checks every section of an article (and the sections inside it).
 *
 * @param {object} articleTexts - The article's texts.
 * @param {object[]} sections - The sections.
 * @param {string} projectId - The project (for the message).
 */
function checkArticleSections( articleTexts, sections, projectId ) {
    for ( const section of sections ) {
        requireText( articleTexts, section.title, projectId );

        if ( section.index ) {
            requireText( articleTexts, section.index, projectId );
        }

        for ( const block of section.blocks ) {
            if ( block.text ) {
                requireText( articleTexts, block.text, projectId );
            }

            if ( block.alt ) {
                requireText( articleTexts, block.alt, projectId );
            }

            checkRichBlock( articleTexts, block, projectId );
        }

        if ( section.sections ) {
            checkArticleSections( articleTexts, section.sections, projectId );
        }
    }
}

/**
 * Checks the texts of the richer blocks (cards, checklist, callout, commands, timelines).
 *
 * @param {object} articleTexts - The article's texts.
 * @param {object} block - The block.
 * @param {string} projectId - The project (for the message).
 */
function checkRichBlock( articleTexts, block, projectId ) {
    for ( const item of block.cards ? block.items : [] ) {
        requireText( articleTexts, `${ block.cards }.${ item.id }.text`, projectId );

        if ( !item.name ) {
            requireText( articleTexts, `${ block.cards }.${ item.id }.title`, projectId );
        }

        if ( block.subtitle ) {
            requireText( articleTexts, `${ block.cards }.${ item.id }.${ block.subtitle }`, projectId );
        }
    }

    for ( const key of [ block.checklist, block.title ].filter( Boolean ) ) {
        requireText( articleTexts, key, projectId );
    }

    if ( block.callout ) {
        requireText( articleTexts, `${ block.callout }.title`, projectId );
        requireText( articleTexts, `${ block.callout }.text`, projectId );
    }

    for ( const item of block.commands ? block.items : [] ) {
        requireText( articleTexts, `${ block.commands }.${ item.id }`, projectId );
    }

    for ( const timeline of block.timelines ?? [] ) {
        requireText( articleTexts, timeline.title, projectId );

        for ( const release of timeline.releases ) {
            requireText( articleTexts, `releases.items.${ release.id }`, projectId );

            if ( release.status ) {
                requireText( articleTexts, `releases.${ release.status }`, projectId );
            }
        }
    }

    if ( block.themePicker ) {
        requireText( articleTexts, 'customisation.picker', projectId );
        requireText( articleTexts, 'customisation.basedOn', projectId );
    }
}

// Projects
for ( const project of projects ) {
    for ( const key of [ 'name', 'tagline', 'summary' ] ) {
        requireText( spanishTexts, `projects.items.${ project.id }.${ key }`, project.id );
    }

    for ( const categoryId of project.categories ) {
        if ( !categories.some( category => category.id === categoryId ) ) {
            problems.push( `${ project.id }: unknown category ${ categoryId }` );
        }
    }

    for ( const techId of project.techs ) {
        if ( !( techId in techs ) ) {
            problems.push( `${ project.id }: unknown technology ${ techId }` );
        }
    }

    if ( !statuses.includes( project.status ) ) {
        problems.push( `${ project.id }: unknown status ${ project.status }` );
    }

    for ( const link of project.links ) {
        requireText( spanishTexts, `projects.links.${ link.id }`, project.id );
    }

    // The article and the version history live in the project's own language file
    if ( project.article || project.history ) {
        const articleTexts = ( await import( `../js/locales/es/articles/${ project.id }.js` ) ).default;

        if ( project.article ) {
            checkArticleSections( articleTexts, project.article, project.id );
        }

        for ( const version of project.history ?? [] ) {
            for ( const key of [ 'name', 'date', 'content' ] ) {
                requireText( articleTexts, `history.${ version.id }.${ key }`, project.id );
            }
        }
    }
}

// Career
for ( const job of experience ) {
    for ( const key of [ 'role', 'date', 'summary', 'details' ] ) {
        requireText( spanishTexts, `home.experience.items.${ job.id }.${ key }`, 'experience' );
    }
}

for ( const jobId of otherJobs ) {
    for ( const key of [ 'role', 'place', 'date' ] ) {
        requireText( spanishTexts, `home.experience.items.${ jobId }.${ key }`, 'otherJobs' );
    }
}

for ( const studyId of education ) {
    for ( const key of [ 'name', 'date', 'summary' ] ) {
        requireText( spanishTexts, `home.education.items.${ studyId }.${ key }`, 'education' );
    }
}

for ( const certificate of certifications ) {
    for ( const key of [ 'title', 'subtitle' ] ) {
        requireText( spanishTexts, `home.education.certItems.${ certificate.id }.${ key }`, 'certifications' );
    }
}

// Profile, stack and contact page
for ( const factId of facts ) {
    requireText( spanishTexts, `home.facts.${ factId }.value`, 'facts' );
    requireText( spanishTexts, `home.facts.${ factId }.label`, 'facts' );
}

for ( const field of knowledge ) {
    for ( const key of [ 'title', 'summary', 'detail' ] ) {
        requireText( spanishTexts, `home.knowledge.items.${ field.id }.${ key }`, 'knowledge' );
    }
}

for ( const group of stack ) {
    requireText( spanishTexts, `home.stack.groups.${ group.id }`, 'stack' );
}

for ( const strength of strengths ) {
    requireText( spanishTexts, `contact.strengths.${ strength.id }.title`, 'strengths' );
    requireText( spanishTexts, `contact.strengths.${ strength.id }.text`, 'strengths' );
}

for ( const skillId of softSkills ) {
    requireText( spanishTexts, `contact.skills.${ skillId }`, 'softSkills' );
}

for ( const option of openTo ) {
    requireText( spanishTexts, `contact.open.items.${ option.id }.title`, 'openTo' );
    requireText( spanishTexts, `contact.open.items.${ option.id }.text`, 'openTo' );
}

// Result
if ( problems.length > 0 ) {
    console.log( problems.join( '\n' ) );
    process.exit( 1 );
}

console.log( `ok: ${ projects.length } projects, every text found` );
