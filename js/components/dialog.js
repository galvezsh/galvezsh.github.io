'use strict';

import { createElement } from '../core/dom.js';
import createIcon from './icon.js';

/**
 * Windows over the page, built on the browser's own `<dialog>`: it keeps the keyboard focus
 * inside, closes with Escape and gives the focus back when it closes. A click on the dark
 * background around it closes it too.
 */

/**
 * Opens a window with some content and removes it from the page once it is closed.
 *
 * @param {object} context - The app context.
 * @param {object} options
 * @param {string} options.label - The window's accessible name.
 * @param {string} [options.className] - Extra classes (`dialog--viewer` for the picture viewer).
 * @param {(closeDialog: () => void) => *} options.createContent - Builds the content; it receives
 *   the function that closes the window.
 * @returns {HTMLDialogElement} The open window.
 */
export function openDialog( context, { label, className, createContent } ) {
    const { translate } = context;

    const dialog = createElement( 'dialog', { class: [ 'dialog', className ], 'aria-label': label } );
    const closeDialog = () => dialog.close();

    const closeButton = createElement( 'button', {
        class: 'icon-button dialog__close',
        type: 'button',
        'aria-label': translate( 'common.close' ),
        title: translate( 'common.close' ),
        onClick: closeDialog
    }, createIcon( 'close' ) );

    dialog.append( closeButton, ...[ createContent( closeDialog ) ].flat() );

    // A click on the background (the dialog itself, not its content) closes it
    dialog.addEventListener( 'click', event => {
        if ( event.target === dialog ) {
            closeDialog();
        }
    } );

    dialog.addEventListener( 'close', () => dialog.remove() );

    document.body.append( dialog );
    dialog.showModal();

    return dialog;
}

/**
 * Asks for a confirmation before doing something.
 *
 * @param {object} context - The app context.
 * @param {object} options
 * @param {string} options.title - The question.
 * @param {string} options.text - What will happen.
 * @param {string} options.confirmLabel - The label of the button that confirms.
 * @param {() => void} options.onConfirm - What to do when the visitor confirms.
 * @returns {HTMLDialogElement} The open window.
 */
export function openConfirmDialog( context, { title, text, confirmLabel, onConfirm } ) {
    const { translate } = context;

    return openDialog( context, {
        label: title,
        className: 'dialog--confirm',
        createContent: closeDialog => {
            const cancelButton = createElement( 'button', {
                class: 'button button--ghost',
                type: 'button',
                onClick: closeDialog
            }, translate( 'common.cancel' ) );

            const confirmButton = createElement( 'button', {
                class: 'button button--primary',
                type: 'button',
                onClick: () => {
                    closeDialog();
                    onConfirm();
                }
            }, confirmLabel );

            return [
                createElement( 'h2', { class: 'dialog__title' }, title ),
                createElement( 'p', { class: 'dialog__text' }, text ),
                createElement( 'div', { class: 'dialog__actions' }, cancelButton, confirmButton )
            ];
        }
    } );
}
