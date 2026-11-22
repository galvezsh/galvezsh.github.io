'use strict';

import documentView from '../components/documentView.js';
import layout from './layout.js';
import { findDocument } from '../data/documents.js';
import notFound from './notFound.js';

/** The document named by `<body data-doc="...">`. */
const doc = findDocument(document.body.dataset.doc);

/**
 * A document page. A document can carry a notice (such as "in progress"), shown as a toast the
 * first time it renders.
 */
export default doc ? {
    title: t => t(`docs.${doc.id}.pageTitle`),

    /**
     * @param {object} ctx The app context.
     * @returns {HTMLElement[]} The page.
     */
    render(ctx) {
        if (doc.notice && !this.noticeShown) {
            this.noticeShown = true;
            setTimeout(() => ctx.toast(doc.notice.level, ctx.t(doc.notice.text), 8), 600);
        }
        return layout(ctx, 'documents', documentView(ctx, doc));
    }
} : notFound;
