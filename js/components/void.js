'use strict';

import { h } from '../core/dom.js';

/**
 * "Welcome to the void": a full-screen greeting on the first visit, gone after three seconds or
 * at the first click or key.
 */
export function showVoid() {
    const overlay = h('div', { class: 'void', 'aria-hidden': 'true' }, h('h1', null, 'Welcome to the void'));

    const hide = () => {
        if (overlay.classList.contains('void--leaving')) return;
        overlay.classList.add('void--leaving');
        overlay.addEventListener('animationend', () => overlay.remove(), { once: true });
        document.removeEventListener('keydown', hide);
    };

    overlay.addEventListener('click', hide);
    document.addEventListener('keydown', hide);
    document.body.append(overlay);
    setTimeout(hide, 3000);
}
