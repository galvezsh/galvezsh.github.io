'use strict';

import { h, paragraphs } from '../core/dom.js';

/**
 * Creates the modal window (once per page, outside the rendered page) and returns its two kinds:
 * an information window with a Close button, and a question with Accept and Cancel.
 *
 * It closes with its buttons, with Escape or with a click outside it, and gives the focus back to
 * whatever had it before.
 *
 * @param {(key: string) => string} t Translates a text key (for the buttons).
 * @returns {{info: Function, question: Function, close: Function}} The modal's functions.
 */
export function createModal(t) {
    let previousFocus = null;
    const title = h('h3', { class: 'modal__header', id: 'modal-title' });
    const body = h('div', { class: 'modal__body' });
    const footer = h('div', { class: 'modal__footer' });
    const backdrop = h('div', { class: 'modal', hidden: true, onClick: event => event.target === backdrop && close() },
        h('div', { class: 'modal__content', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'modal-title' }, title, body, footer));
    document.body.append(backdrop);

    /** Escape closes the window. */
    const onKeyDown = event => {
        if (event.key === 'Escape') close();
    };

    /**
     * Fills the window and shows it.
     *
     * @param {string} heading The title.
     * @param {string|Array|Node} content A text (paragraphs and inline markup allowed) or nodes.
     * @param {HTMLElement[]} buttons The buttons, the first one gets the focus.
     */
    function open(heading, content, buttons) {
        previousFocus = document.activeElement;
        title.textContent = heading;
        body.replaceChildren(...(content instanceof Node ? [content] : paragraphs(content)));
        footer.replaceChildren(...buttons);
        backdrop.hidden = false;
        backdrop.classList.remove('modal--leaving');
        document.addEventListener('keydown', onKeyDown);
        buttons[0]?.focus();
    }

    /** Hides the window with a fade. */
    function close() {
        if (backdrop.hidden) return;
        document.removeEventListener('keydown', onKeyDown);
        backdrop.classList.add('modal--leaving');
        backdrop.addEventListener('animationend', () => {
            backdrop.hidden = true;
            backdrop.classList.remove('modal--leaving');
        }, { once: true });
        previousFocus?.focus?.();
    }

    const button = (label, variant, onClick) => h('button', { class: variant, type: 'button', onClick }, label);

    return {
        close,

        /**
         * Shows information with a Close button.
         *
         * @param {string} heading The title.
         * @param {string|Array|Node} content The content.
         */
        info: (heading, content) => open(heading, content, [button(t('common.close'), 'secondary', close)]),

        /**
         * Asks something: Accept runs `onAccept`, Cancel only closes.
         *
         * @param {string} heading The title.
         * @param {string|Array|Node} content The question.
         * @param {() => void} onAccept What Accept does.
         */
        question: (heading, content, onAccept) => open(heading, content, [
            button(t('common.accept'), 'primary', () => { close(); onAccept(); }),
            button(t('common.cancel'), 'secondary', close)
        ])
    };
}
