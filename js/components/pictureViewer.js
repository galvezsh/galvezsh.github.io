'use strict';

import { createElement } from '../core/dom.js';
import createIcon from './icon.js';
import { openDialog } from './dialog.js';

/**
 * Opens the picture viewer: one picture at a time, as big as it fits, with previous and next
 * buttons (also the arrow keys) and a counter.
 *
 * @param {object} context - The app context.
 * @param {Array<{ src: string, alt?: string, caption?: string }>} pictures - The pictures.
 * @param {number} [firstPictureIndex] - The picture shown first.
 * @returns {HTMLDialogElement} The open viewer.
 */
export function openPictureViewer( context, pictures, firstPictureIndex = 0 ) {
    const { translate } = context;
    const hasSeveralPictures = pictures.length > 1;
    let currentIndex = firstPictureIndex;

    // The parts that change with each picture
    const pictureElement = createElement( 'img', { class: 'viewer__image', alt: '' } );
    const captionElement = createElement( 'p', { class: 'viewer__caption' } );
    const counterElement = createElement( 'span', { class: 'viewer__counter' } );

    /** Shows the picture at `currentIndex`. */
    function showCurrentPicture() {
        const picture = pictures[ currentIndex ];

        pictureElement.src = picture.src;
        pictureElement.alt = picture.alt ?? '';

        captionElement.textContent = picture.caption ?? '';
        captionElement.hidden = !picture.caption;

        counterElement.textContent = `${ currentIndex + 1 } / ${ pictures.length }`;
    }

    /**
     * Moves to the previous or the next picture (going round at the ends).
     *
     * @param {number} step - `+1` for the next picture, `-1` for the previous one.
     */
    function movePicture( step ) {
        currentIndex = ( currentIndex + step + pictures.length ) % pictures.length;
        showCurrentPicture();
    }

    // The window and its buttons
    const previousButton = hasSeveralPictures && createElement( 'button', {
        class: 'icon-button viewer__nav viewer__nav--prev',
        type: 'button',
        'aria-label': translate( 'viewer.previous' ),
        onClick: () => movePicture( -1 )
    }, createIcon( 'chevronLeft' ) );

    const nextButton = hasSeveralPictures && createElement( 'button', {
        class: 'icon-button viewer__nav viewer__nav--next',
        type: 'button',
        'aria-label': translate( 'viewer.next' ),
        onClick: () => movePicture( 1 )
    }, createIcon( 'chevronRight' ) );

    const bottomBar = createElement( 'figcaption', { class: 'viewer__bar' },
        captionElement,
        hasSeveralPictures && counterElement
    );

    const dialog = openDialog( context, {
        label: translate( 'viewer.label' ),
        className: 'dialog--viewer',
        createContent: () => createElement( 'figure', { class: 'viewer' }, previousButton, pictureElement, nextButton, bottomBar )
    } );

    // The arrow keys move between pictures
    dialog.addEventListener( 'keydown', event => {
        if ( event.key === 'ArrowRight' ) {
            movePicture( 1 );
        }

        if ( event.key === 'ArrowLeft' ) {
            movePicture( -1 );
        }
    } );

    showCurrentPicture();

    return dialog;
}
