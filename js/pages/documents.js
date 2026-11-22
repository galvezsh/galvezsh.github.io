'use strict';

import { paragraphs } from '../core/dom.js';
import timeline from '../components/timeline.js';
import layout, { block } from './layout.js';
import { documents } from '../data/documents.js';

/**
 * The list of personal documents, newest first.
 */
export default {
    title: t => t('header.documents'),

    /**
     * @param {object} ctx The app context.
     * @returns {HTMLElement[]} The page.
     */
    render(ctx) {
        const { t } = ctx;

        return layout(ctx, 'documents',
            block('title', paragraphs(t('documents.intro'))),
            block('documents', timeline({
                title: t('documents.title'), icon: 'listCheck',
                items: documents.map(doc => ({
                    ...t(`documents.items.${doc.id}`),
                    link: doc.href,
                    linkText: t('documents.see')
                }))
            }))
        );
    }
};
