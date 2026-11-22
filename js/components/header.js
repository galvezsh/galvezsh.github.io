'use strict';

import { h } from '../core/dom.js';
import { languages } from '../core/i18n.js';
import icon from './icon.js';

/**
 * The top bar of every page: the light/dark switch, the navigation and the language button, which
 * opens a window with every language.
 *
 * @param {object} ctx The app context.
 * @param {string} current The id of the current page in `site.nav` (it is shown as active).
 * @returns {HTMLElement[]} The skip link and the header.
 */
export default function header(ctx, current) {
    const { t, site } = ctx;

    const modeButton = h('button', {
        class: 'header__button', type: 'button',
        onClick: () => ctx.set({ mode: ctx.state().scheme === 'dark' ? 'light' : 'dark' })
    });
    ctx.watch(state => {
        const toLight = state.scheme === 'dark';
        modeButton.replaceChildren(icon(toLight ? 'sun' : 'moon'));
        modeButton.setAttribute('aria-label', t(toLight ? 'header.toLight' : 'header.toDark'));
        modeButton.title = modeButton.getAttribute('aria-label');
    });

    const languageList = () => h('div', { class: 'languages' }, Object.entries(languages).map(([code, language]) =>
        h('button', {
            class: ['languages__item', code === t.code && 'languages__item--current'], type: 'button', lang: code,
            'aria-current': code === t.code ? 'true' : null,
            onClick: () => {
                ctx.modal.close();
                ctx.set({ locale: code });
            }
        }, language.name)));

    const languageButton = h('button', {
        class: 'header__button', type: 'button',
        'aria-label': t('header.language'), title: t('header.language'),
        onClick: () => ctx.modal.info(t('header.language'), languageList())
    }, icon('language'));

    return [
        h('a', { class: 'skip-link', href: '#content' }, t('header.skip')),
        h('header', { class: 'header' },
            modeButton,
            h('nav', { 'aria-label': t('header.nav') }, site.nav.map(item => h('a', {
                href: item.href,
                class: item.id === current ? 'active' : null,
                'aria-current': item.id === current ? 'page' : null
            }, t(`header.${item.id}`)))),
            languageButton)
    ];
}
