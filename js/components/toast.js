'use strict';

import { h } from '../core/dom.js';
import icon from './icon.js';

/** The toast levels: their icon and the text of their header (`common.<level>`). */
const LEVELS = ['info', 'warning', 'error'];

/** Toasts on screen at most; a new one beyond that sends the oldest away. */
const MAX_VISIBLE = 4;

/**
 * Creates the toast area (once per page, outside the rendered page so it survives a new render)
 * and returns the function that shows a toast in it.
 *
 * Toasts stack like notifications: a new one appears at the bottom and the ones before it slide up.
 * Each one leaves on its own after its time, or when it is clicked.
 *
 * @param {(key: string) => string} t Translates a text key (for the headers and the close button).
 * @returns {(level: 'info'|'warning'|'error', message: string, seconds?: number) => void} Shows a toast.
 */
export function createToaster(t) {
    const region = h('div', { class: 'toasts', role: 'status', 'aria-live': 'polite' });
    document.body.append(region);

    /**
     * Moves the toasts already on screen smoothly to their new place (FLIP: remember where they
     * were, change the layout, then animate from the old place to the new one).
     *
     * @param {() => void} change The layout change (a toast added or removed).
     */
    const animateLayout = change => {
        const toasts = [...region.children];
        const before = new Map(toasts.map(toast => [toast, toast.getBoundingClientRect().top]));
        change();
        for (const toast of toasts) {
            if (!toast.isConnected) continue;
            const shift = before.get(toast) - toast.getBoundingClientRect().top;
            if (!shift) continue;
            toast.animate([{ transform: `translateY(${shift}px)` }, { transform: 'none' }], { duration: 250, easing: 'ease-out' });
        }
    };

    /**
     * Takes a toast away: it fades out, then the rest close the gap.
     *
     * @param {HTMLElement} toast The toast.
     */
    const dismiss = toast => {
        if (toast.dataset.leaving) return;
        toast.dataset.leaving = 'true';
        toast.classList.add('toast--leaving');
        toast.addEventListener('animationend', () => animateLayout(() => toast.remove()), { once: true });
    };

    return (level, message, seconds = 5) => {
        const kind = LEVELS.includes(level) ? level : 'info';
        const toast = h('div', { class: ['toast', `toast--${kind}`], role: kind === 'error' ? 'alert' : null },
            h('div', { class: 'toast__header' },
                icon(kind),
                h('span', null, t(`common.${kind}`)),
                h('button', { class: 'toast__close', type: 'button', 'aria-label': t('common.close'), onClick: () => dismiss(toast) }, icon('close'))),
            h('div', { class: 'toast__body' }, message));

        const visible = [...region.children].filter(item => !item.dataset.leaving);
        if (visible.length >= MAX_VISIBLE) dismiss(visible[0]);

        animateLayout(() => region.append(toast));
        setTimeout(() => dismiss(toast), seconds * 1000);
    };
}
