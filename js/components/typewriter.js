'use strict';

import { createElement } from '../core/dom.js';

/** Milliseconds between letters while typing, and while deleting. */
const TYPING_DELAY = 70;
const DELETING_DELAY = 40;

/** Milliseconds before the first letter appears. */
const START_DELAY = 600;

/** How long a finished sentence stays on screen before its ending is deleted. */
const PAUSE_AFTER_SENTENCE = 2200;

/** How long to wait, with the ending deleted, before typing the next one. */
const PAUSE_BEFORE_NEXT_ENDING = 400;

/**
 * Creates a text that types itself letter by letter, as if someone were writing it: first the
 * beginning, then one ending; after a pause the ending is deleted and the next one is typed, for
 * ever. With reduced motion the first full sentence is shown at once, without animation.
 *
 * @param {object} context - The app context (its `addCleanup` stops the timer when the page is
 *   drawn again).
 * @param {object} options
 * @param {string} options.beginning - The part that is typed once and stays.
 * @param {string[]} options.endings - The endings that take turns after the beginning.
 * @returns {HTMLElement} The text, followed by a blinking cursor.
 */
export default function createTypewriter( context, { beginning, endings } ) {
    const textElement = createElement( 'span' );
    const cursor = createElement( 'span', { class: 'typewriter__cursor', 'aria-hidden': 'true' } );
    const typewriter = createElement( 'span', { class: 'typewriter' }, textElement, cursor );

    // No animation: the first sentence, complete
    const prefersReducedMotion = window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;

    if ( prefersReducedMotion ) {
        textElement.textContent = `${ beginning } ${ endings[ 0 ] }`;
        return typewriter;
    }

    // Where the animation is
    let endingIndex = 0;
    let lettersShown = 0;
    let isDeleting = false;
    let timer = null;

    /** Writes or deletes one letter and schedules the next step. */
    function nextStep() {
        const sentence = `${ beginning } ${ endings[ endingIndex ] }`;

        if ( !isDeleting ) {
            typeOneLetter( sentence );
        } else {
            deleteOneLetter( sentence );
        }
    }

    /**
     * Adds the next letter; at the end of the sentence, pauses and starts deleting.
     *
     * @param {string} sentence - The sentence being typed.
     */
    function typeOneLetter( sentence ) {
        lettersShown += 1;
        textElement.textContent = sentence.slice( 0, lettersShown );

        const sentenceIsComplete = lettersShown === sentence.length;

        if ( sentenceIsComplete ) {
            isDeleting = true;
            timer = setTimeout( nextStep, PAUSE_AFTER_SENTENCE );
        } else {
            timer = setTimeout( nextStep, TYPING_DELAY );
        }
    }

    /**
     * Removes the last letter; once only the beginning is left, moves on to the next ending.
     *
     * @param {string} sentence - The sentence being deleted.
     */
    function deleteOneLetter( sentence ) {
        lettersShown -= 1;
        textElement.textContent = sentence.slice( 0, lettersShown );

        const onlyBeginningLeft = lettersShown === beginning.length + 1;

        if ( onlyBeginningLeft ) {
            isDeleting = false;
            endingIndex = ( endingIndex + 1 ) % endings.length;
            timer = setTimeout( nextStep, PAUSE_BEFORE_NEXT_ENDING );
        } else {
            timer = setTimeout( nextStep, DELETING_DELAY );
        }
    }

    timer = setTimeout( nextStep, START_DELAY );
    context.addCleanup( () => clearTimeout( timer ) );

    return typewriter;
}
