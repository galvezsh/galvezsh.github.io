'use strict';

import { createElement, formatText } from '../core/dom.js';
import createIcon from '../components/icon.js';
import { createButton, createChip, createParagraphs, createTechChip, formatPeriod } from '../components/ui.js';
import createProjectCover from '../components/projectCover.js';
import createProjectCard, { createStatusChip } from '../components/projectCard.js';
import { createGithubPanel } from '../components/githubStats.js';
import createArticle from '../components/article.js';
import createTimeline from '../components/timeline.js';
import { openPictureViewer } from '../components/pictureViewer.js';
import { techs } from '../data/catalog.js';
import { projects } from '../data/projects/index.js';
import { refreshCommitCount, refreshRepositoryList } from '../services/github.js';

/** How many other projects are suggested at the end of the page. */
const OTHER_PROJECTS_SHOWN = 3;

/**
 * Creates a project's page: the header (what it is, buttons, cover); then the summary, the
 * pictures, the article and the version history, next to a side panel (GitHub, technologies and
 * the article's index); and other projects at the end.
 *
 * @param {object} context - The app context.
 * @param {object} project - The project.
 * @returns {HTMLElement[]} The page's parts.
 */
export default function createProjectDetail( context, project ) {
    const article = project.article ? createArticle( context, project ) : null;

    // Fresh numbers from GitHub: every repository (also for the other projects' cards) and this
    // project's commits; nothing is asked if the saved answers are still fresh
    if ( project.repository && !project.repository.private ) {
        refreshRepositoryList();
        refreshCommitCount( project.repository.name );
    }

    // Main column: summary, pictures, article and version history
    const mainColumn = createElement( 'div', { class: 'project-content' },
        createSummary( context, project ),
        project.gallery.length > 0 && createGallery( context, project ),
        article?.body,
        project.history && createVersionHistory( context, project )
    );

    // Side column: GitHub, technologies and the article's index
    const sideColumn = createElement( 'aside', { class: 'project-aside' },
        createGithubPanel( context, project ),
        createTechnologiesPanel( context, project ),
        article?.index
    );

    return [
        createProjectHeader( context, project, Boolean( article ) ),
        createElement( 'div', { class: 'container project-layout' }, mainColumn, sideColumn ),
        createOtherProjects( context, project )
    ];
}

/**
 * Creates the top of the page: back link, categories and status, name, tagline, period, buttons
 * and the cover.
 *
 * @param {object} context - The app context.
 * @param {object} project - The project.
 * @param {boolean} hasArticle - Whether to show the "read the article" button.
 * @returns {HTMLElement} The header.
 */
function createProjectHeader( context, project, hasArticle ) {
    const { translate } = context;
    const projectText = key => translate( `projects.items.${ project.id }.${ key }` );
    const repository = project.repository;

    // Buttons: repository (if public), the project's links and the article
    const repositoryButton = repository && !repository.private && createButton( {
        label: translate( 'project.repository' ),
        href: `https://github.com/${ repository.name }`,
        icon: 'github',
        external: true
    } );

    const linkButtons = project.links.map( link => createButton( {
        label: translate( `projects.links.${ link.id }` ),
        href: link.href,
        icon: 'external',
        variant: 'ghost',
        external: !link.href.startsWith( '/' )
    } ) );

    const articleButton = hasArticle && createButton( {
        label: translate( 'project.read' ),
        href: '#article',
        icon: 'article',
        variant: 'ghost'
    } );

    const buttons = [ repositoryButton, ...linkButtons, articleButton ].filter( Boolean );

    // Text side
    const labels = createElement( 'div', { class: 'project-card__meta' },
        project.categories.map( categoryId => createChip( translate( `projects.categories.${ categoryId }` ) ) ),
        createStatusChip( context, project.status )
    );

    const textSide = createElement( 'div', { class: 'project-hero__copy' },
        labels,
        createElement( 'h1', { id: 'project-title' }, projectText( 'name' ) ),
        createElement( 'p', { class: 'lead' }, formatText( projectText( 'tagline' ) ) ),
        createElement( 'p', { class: 'project-hero__period' }, createIcon( 'calendar', { size: 16 } ), formatPeriod( translate, project ) ),
        buttons.length > 0 && createElement( 'div', { class: 'hero__actions' }, buttons )
    );

    const coverSide = createElement( 'div', { class: 'project-hero__cover' }, createProjectCover( context, project, { loadNow: true } ) );

    const backLink = createElement( 'a', { class: 'back-link', href: '/projects/' }, createIcon( 'arrowLeft', { size: 16 } ), translate( 'project.back' ) );

    return createElement( 'section', { class: 'project-hero', 'aria-labelledby': 'project-title' },
        createElement( 'div', { class: 'container' },
            backLink,
            createElement( 'div', { class: 'project-hero__inner' }, textSide, coverSide )
        )
    );
}

/**
 * Creates the "what it's about" block.
 *
 * @param {object} context - The app context.
 * @param {object} project - The project.
 * @returns {HTMLElement} The block.
 */
function createSummary( context, project ) {
    const { translate } = context;

    return createElement( 'section', { class: 'project-block reveal', 'aria-labelledby': 'summary-title' },
        createElement( 'h2', { id: 'summary-title', class: 'project-block__title' }, translate( 'project.summary' ) ),
        createElement( 'div', { class: 'prose' }, createParagraphs( translate( `projects.items.${ project.id }.summary` ) ) )
    );
}

/**
 * Creates the side panel with all the project's technologies.
 *
 * @param {object} context - The app context.
 * @param {object} project - The project.
 * @returns {HTMLElement} The panel.
 */
function createTechnologiesPanel( context, project ) {
    return createElement( 'section', { class: 'side-panel' },
        createElement( 'h2', { class: 'side-panel__title' }, createIcon( 'code', { size: 18 } ), context.translate( 'project.techs' ) ),
        createElement( 'div', { class: 'project-card__techs' }, project.techs.map( techId => createTechChip( techs[ techId ] ) ) )
    );
}

/**
 * Creates the project's pictures as thumbnails; each one opens the picture viewer.
 *
 * @param {object} context - The app context.
 * @param {object} project - The project.
 * @returns {HTMLElement} The block.
 */
function createGallery( context, project ) {
    const { translate } = context;
    const projectName = translate( `projects.items.${ project.id }.name` );

    const pictures = project.gallery.map( ( picture, pictureIndex ) => ( {
        src: picture.src,
        alt: translate( 'viewer.alt', { name: projectName, number: pictureIndex + 1 } )
    } ) );

    const thumbnails = project.gallery.map( ( picture, pictureIndex ) => createElement( 'li', null,
        createElement( 'button', {
            class: 'gallery__item',
            type: 'button',
            'aria-label': translate( 'viewer.openNumber', { number: pictureIndex + 1 } ),
            onClick: () => openPictureViewer( context, pictures, pictureIndex )
        }, createElement( 'img', { src: picture.src, alt: '', loading: 'lazy' } ) )
    ) );

    const arePhoneScreenshots = project.gallery[ 0 ]?.kind === 'phone';

    return createElement( 'section', { class: 'project-block reveal', 'aria-labelledby': 'gallery-title' },
        createElement( 'h2', { id: 'gallery-title', class: 'project-block__title' }, translate( 'project.gallery' ) ),
        createElement( 'ul', { class: [ 'gallery', arePhoneScreenshots && 'gallery--phones' ] }, thumbnails )
    );
}

/**
 * Creates the version history (Digital Void's): a timeline with a picture of each version.
 *
 * @param {object} context - The app context.
 * @param {object} project - The project.
 * @returns {HTMLElement} The block.
 */
function createVersionHistory( context, project ) {
    const { translate } = context;
    const versionText = ( versionId, key ) => translate( `articles.${ project.id }.history.${ versionId }.${ key }` );

    // Every version's picture, so the viewer can move between them
    const pictures = project.history
        .filter( version => version.image )
        .map( version => ( {
            src: version.image,
            alt: versionText( version.id, 'name' ),
            caption: `${ versionText( version.id, 'name' ) } · ${ version.version }`
        } ) );

    const timelineEntries = project.history.map( version => {
        const isCurrent = Boolean( version.status );

        return {
            title: `${ versionText( version.id, 'name' ) } · ${ version.version }`,
            date: versionText( version.id, 'date' ),
            text: versionText( version.id, 'content' ),
            status: version.status,
            tag: isCurrent ? translate( 'project.current' ) : null,
            extra: version.image ? createVersionPicture( context, version, pictures ) : null
        };
    } );

    return createElement( 'section', { class: 'project-block', id: 'history', 'aria-labelledby': 'history-title' },
        createElement( 'h2', { id: 'history-title', class: 'project-block__title reveal' }, createIcon( 'history', { size: 22 } ), translate( 'project.history' ) ),
        createTimeline( timelineEntries )
    );
}

/**
 * Creates the picture of one version; clicking it opens the viewer.
 *
 * @param {object} context - The app context.
 * @param {object} version - The version.
 * @param {object[]} pictures - All the versions' pictures.
 * @returns {HTMLElement} The button with the picture.
 */
function createVersionPicture( context, version, pictures ) {
    const label = context.translate( 'project.seeVersion', { version: version.version } );
    const pictureIndex = pictures.findIndex( picture => picture.src === version.image );

    return createElement( 'button', {
        class: 'timeline__shot',
        type: 'button',
        'aria-label': label,
        onClick: () => openPictureViewer( context, pictures, pictureIndex )
    },
        createElement( 'img', { src: version.image, alt: '', loading: 'lazy' } ),
        createElement( 'span', null, createIcon( 'image', { size: 15 } ), label )
    );
}

/**
 * Creates the "other projects" section at the end of the page.
 *
 * @param {object} context - The app context.
 * @param {object} currentProject - The project of this page (left out).
 * @returns {HTMLElement} The section.
 */
function createOtherProjects( context, currentProject ) {
    const { translate } = context;

    const otherProjects = projects
        .filter( project => project.id !== currentProject.id )
        .slice( 0, OTHER_PROJECTS_SHOWN );

    const heading = createElement( 'header', { class: 'section__head section__head--split reveal' },
        createElement( 'h2', { id: 'more-title' }, translate( 'project.more' ) ),
        createButton( { label: translate( 'project.back' ), href: '/projects/', icon: 'grid', variant: 'ghost' } )
    );

    return createElement( 'section', { class: 'section', 'aria-labelledby': 'more-title' },
        createElement( 'div', { class: 'container' },
            heading,
            createElement( 'div', { class: 'project-grid' }, otherProjects.map( project => createProjectCard( context, project ) ) )
        )
    );
}
