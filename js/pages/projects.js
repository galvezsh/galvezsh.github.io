'use strict';

import { createElement } from '../core/dom.js';
import createHeader from '../components/header.js';
import createFooter from '../components/footer.js';
import createLogo from '../components/logo.js';
import { createButton } from '../components/ui.js';
import createProjectList from '../sections/projectList.js';
import createProjectDetail from '../sections/projectDetail.js';
import { findProject } from '../data/projects/index.js';

/**
 * The projects page (`/projects/`): the list with its filters or, when the address has
 * `?id=<id>`, that one project. A project's article is a separate language file
 * (`articles/<id>`), downloaded only here.
 */
const projectsPage = {

    /**
     * The extra language file this page needs: the article of the project shown, if it has one.
     *
     * @param {URLSearchParams} urlParameters - The address's parameters.
     * @returns {string[]} The files.
     */
    extraTextFiles( urlParameters ) {
        const projectId = urlParameters.get( 'id' );
        const project = findProject( projectId );

        return project?.article ? [ `articles/${ projectId }` ] : [];
    },

    /**
     * The document's title: the project's name, or "Projects".
     *
     * @param {object} context - The app context.
     * @returns {string} The title.
     */
    title( context ) {
        const { translate, site } = context;
        const projectId = context.urlParameters.get( 'id' );

        if ( !projectId ) {
            return translate( 'meta.projectsTitle', { name: site.name } );
        }

        const pageName = findProject( projectId ) ? translate( `projects.items.${ projectId }.name` ) : translate( 'project.missing.title' );

        return `${ pageName } · ${ site.name }`;
    },

    /**
     * The document's description: the project's tagline, or the site's description.
     *
     * @param {object} context - The app context.
     * @returns {string} The description.
     */
    description( context ) {
        const project = findProject( context.urlParameters.get( 'id' ) );

        return project ? context.translate( `projects.items.${ project.id }.tagline` ) : context.translate( 'meta.description' );
    },

    /**
     * Draws the page.
     *
     * @param {object} context - The app context.
     * @returns {HTMLElement[]} The page.
     */
    render( context ) {
        const projectId = context.urlParameters.get( 'id' );
        let content;

        if ( !projectId ) {
            content = createProjectList( context );
        } else if ( findProject( projectId ) ) {
            content = createProjectDetail( context, findProject( projectId ) );
        } else {
            content = createProjectNotFound( context );
        }

        return [
            ...createHeader( context ),
            createElement( 'main', { id: 'main', tabindex: '-1' }, content ),
            createFooter( context )
        ];
    }
};

/**
 * Creates the message shown for an id that no project has.
 *
 * @param {object} context - The app context.
 * @returns {HTMLElement} The message.
 */
function createProjectNotFound( context ) {
    const { translate } = context;

    return createElement( 'div', { class: 'container not-found' },
        createLogo( { spin: true, className: 'not-found__logo' } ),
        createElement( 'h1', null, translate( 'project.missing.title' ) ),
        createElement( 'p', { class: 'lead' }, translate( 'project.missing.text' ) ),
        createButton( { label: translate( 'project.back' ), href: '/projects/', icon: 'grid' } )
    );
}

export default projectsPage;
