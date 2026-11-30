'use strict';

import { createElement } from '../core/dom.js';
import createIcon from './icon.js';

/** How many notices can be on screen at once. */
const MAXIMUM_TOASTS = 4;

/** How long a notice stays, and how long its exit animation lasts (milliseconds). */
const TOAST_DURATION = 2600;
const TOAST_EXIT_DURATION = 400;

/**
 * Creates the area where short notices ("toasts") appear, once per page and outside the drawn
 * page so it survives a new drawing, and returns the function that shows a notice in it.
 *
 * @returns {(message: string) => void} Shows a short message for a few seconds.
 */
export function createToaster() {
    const toastArea = createElement( 'div', { class: 'toasts', role: 'status', 'aria-live': 'polite' } );
    document.body.append( toastArea );

    return function showToast( message ) {
        const toast = createElement( 'div', { class: 'toast' },
            createIcon( 'check', { size: 18 } ),
            createElement( 'span', null, message )
        );

        toastArea.append( toast );

        // Too many notices: the oldest ones go
        while ( toastArea.children.length > MAXIMUM_TOASTS ) {
            toastArea.firstElementChild.remove();
        }

        setTimeout( () => toast.classList.add( 'toast--leaving' ), TOAST_DURATION );
        setTimeout( () => toast.remove(), TOAST_DURATION + TOAST_EXIT_DURATION );
    };
}
