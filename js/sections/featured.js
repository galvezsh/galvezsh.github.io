'use strict';

import { createElement } from '../core/dom.js';
import { createButton, createSection } from '../components/ui.js';
import createProjectCard from '../components/projectCard.js';
import { featuredProjects, projects } from '../data/projects/index.js';
import { refreshRepositoryList } from '../services/github.js';

/**
 * Creates the featured projects section: the most worked-on projects (in the order of their
 * `featured` field), with a button to see all of them.
 *
 * @param {object} context - The app context.
 * @returns {HTMLElement} The section.
 */
export default function createFeaturedSection( context ) {
    const { translate } = context;

    const seeAllButton = createButton( {
        label: translate( 'home.featured.all', { count: projects.length } ),
        href: '/projects/',
        icon: 'arrow',
        variant: 'ghost'
    } );

    const cards = featuredProjects.map( project => createProjectCard( context, project ) );

    // Fresh numbers from GitHub (the cards redraw their own line)
    refreshRepositoryList();

    return createSection( {
        id: 'featured',
        eyebrow: translate( 'home.featured.eyebrow' ),
        title: translate( 'home.featured.title' ),
        lead: translate( 'home.featured.lead' ),
        aside: seeAllButton
    }, createElement( 'div', { class: 'project-grid' }, cards ) );
}
