'use strict';

import { h, rich } from '../core/dom.js';
import { heading } from '../components/ui.js';
import timeline from '../components/timeline.js';
import layout, { block } from './layout.js';
import { history } from '../data/about.js';

/**
 * About the site: its version and author, the button that restores the settings, and the history
 * of every version before this one.
 */
export default {
    title: t => t('header.about'),

    /**
     * @param {object} ctx The app context.
     * @returns {HTMLElement[]} The page.
     */
    render(ctx) {
        const { t, site } = ctx;
        const confirmReset = () => ctx.modal.question(t('about.config.confirmTitle'), t('about.config.confirmText'), ctx.reset);

        return layout(ctx, 'about',
            block('about',
                heading('globe', t('about.title')),
                h('p', null, h('span', null, `${t('about.version')} `), h('strong', null, site.version)),
                h('p', null, h('span', null, `${t('about.developers')} `), h('strong', null, site.developers))),

            block('config',
                heading('wrench', t('about.config.title')),
                h('div', { class: 'container-small' },
                    h('p', { class: 'm0' }, rich(t('about.config.label'))),
                    h('button', { class: 'primary', type: 'button', onClick: confirmReset }, t('about.config.button')))),

            block('legacy', timeline({
                title: t('about.history.title'), icon: 'hourglass',
                items: history.map(entry => ({
                    ...t(`about.history.items.${entry.id}`),
                    link: entry.image,
                    linkText: t('about.history.seeImage')
                }))
            }))
        );
    }
};
