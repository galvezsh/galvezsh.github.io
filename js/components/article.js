'use strict';

import { createElement } from '../core/dom.js';
import { createParagraphs } from './ui.js';
import { openPictureViewer } from './pictureViewer.js';
import createKinobuThemePicker from './kinobuThemePicker.js';
import {
    createCalloutBlock,
    createCardsBlock,
    createChecklistBlock,
    createCodeBlock,
    createCommandsBlock,
    createReleaseTimelinesBlock
} from './articleBlocks.js';

/**
 * Creates a project's article: its index (nested like the sections) and the sections themselves.
 * The structure comes from `project.article`; the texts from `articles.<id>.<key>` (the language
 * file the projects page loads).
 *
 * Each section has blocks:
 * - `{ text }`: paragraphs and bullet lists;
 * - `{ image, alt }`: a picture that opens the picture viewer (`{lang}` in its path becomes the
 *   language's code, for pictures with text inside);
 * - `{ video }`: a YouTube video id, embedded from youtube-nocookie.com;
 * - `{ cards }`, `{ checklist }`, `{ callout }`, `{ code }`, `{ commands }`, `{ timelines }`: see
 *   `articleBlocks.js`;
 * - `{ themePicker: true }`: Kinobu's theme playground (`kinobuThemePicker.js`).
 *
 * @param {object} context - The app context.
 * @param {object} project - The project.
 * @returns {{ index: HTMLElement, body: HTMLElement }} The index (open on wide screens) and the
 *   article, which the page places where it wants.
 */
export default function createArticle( context, project ) {
    const { translate } = context;
    const articleText = key => translate( `articles.${ project.id }.${ key }` );

    // Every picture of the article, so the viewer can move between them
    const articlePictures = [];

    /**
     * Creates one block of a section.
     *
     * @param {object} block - The block.
     * @returns {HTMLElement|HTMLElement[]} Its elements.
     */
    function createBlock( block ) {
        if ( block.text ) {
            return createParagraphs( articleText( block.text ) );
        }

        if ( block.image ) {
            return createFigure( block );
        }

        if ( block.video ) {
            return createVideo( block.video );
        }

        if ( block.cards ) {
            return createCardsBlock( articleText, block );
        }

        if ( block.checklist ) {
            return createChecklistBlock( articleText, block );
        }

        if ( block.callout ) {
            return createCalloutBlock( articleText, block );
        }

        if ( block.code ) {
            return createCodeBlock( context, block );
        }

        if ( block.commands ) {
            return createCommandsBlock( articleText, block );
        }

        if ( block.timelines ) {
            return createReleaseTimelinesBlock( translate, articleText, block );
        }

        if ( block.themePicker ) {
            return createKinobuThemePicker( context, articleText );
        }

        console.warn( '[article] Unknown block:', block );
        return null;
    }

    /**
     * Creates a picture with its caption; clicking it opens the viewer.
     *
     * @param {{ image: string, alt: string }} block - The picture's block.
     * @returns {HTMLElement} The figure.
     */
    function createFigure( block ) {
        const source = block.image.replace( '{lang}', translate.languageCode );
        const description = articleText( block.alt );
        const pictureIndex = articlePictures.push( { src: source, alt: description, caption: description } ) - 1;

        const zoomButton = createElement( 'button', {
            class: 'article__zoom',
            type: 'button',
            'aria-label': translate( 'viewer.open' ),
            onClick: () => openPictureViewer( context, articlePictures, pictureIndex )
        }, createElement( 'img', { src: source, alt: description, loading: 'lazy', referrerpolicy: 'no-referrer' } ) );

        return createElement( 'figure', { class: 'article__figure' },
            zoomButton,
            createElement( 'figcaption', null, description )
        );
    }

    /**
     * Creates a section, with its own sections inside.
     *
     * @param {object} section - The section.
     * @param {number} depth - 0 for the top level, 1 for a section inside another...
     * @returns {HTMLElement} The section.
     */
    function createArticleSection( section, depth ) {
        const headingTag = depth === 0 ? 'h2' : 'h3';
        const innerSections = section.sections?.map( innerSection => createArticleSection( innerSection, depth + 1 ) );

        return createElement( 'section', { class: [ 'article__section', 'reveal' ], id: section.id },
            createElement( headingTag, null, articleText( section.title ) ),
            section.blocks.map( createBlock ),
            innerSections
        );
    }

    /**
     * Creates the index: a nested list of links to the sections.
     *
     * @param {object[]} sections - The sections.
     * @returns {HTMLElement} The list.
     */
    function createIndexList( sections ) {
        const items = sections
            .filter( section => section.index )
            .map( section => createElement( 'li', null,
                createElement( 'a', { href: `#${ section.id }` }, articleText( section.index ) ),
                section.sections && createIndexList( section.sections )
            ) );

        return createElement( 'ol', null, items );
    }

    // The index starts open on wide screens and closed on phones
    const isWideScreen = window.matchMedia( '(min-width: 1000px)' ).matches;

    const index = createElement( 'details', { class: 'article-index', open: isWideScreen },
        createElement( 'summary', null, translate( 'project.index' ) ),
        createElement( 'nav', { 'aria-label': translate( 'project.index' ) }, createIndexList( project.article ) )
    );

    const body = createElement( 'article', { class: 'article', id: 'article' },
        project.article.map( section => createArticleSection( section, 0 ) )
    );

    return { index, body };
}

/**
 * Creates an embedded YouTube video (from youtube-nocookie.com, which sets no cookies until it
 * is played).
 *
 * @param {string} videoId - The video's id on YouTube.
 * @returns {HTMLElement} The video.
 */
function createVideo( videoId ) {
    return createElement( 'div', { class: 'article__video' },
        createElement( 'iframe', {
            src: `https://www.youtube-nocookie.com/embed/${ videoId }`,
            title: 'YouTube',
            loading: 'lazy',
            allow: 'picture-in-picture; fullscreen',
            allowfullscreen: true
        } )
    );
}
