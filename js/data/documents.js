'use strict';

import homelab from './docs/homelab.js';
import kinobu from './docs/kinobu.js';

/**
 * The personal documents, newest first. The list's texts are `documents.items.<id>`; each
 * document's structure is in `js/data/docs/<id>.js` and its texts in `docs.<id>`.
 */
export const documents = [kinobu, homelab];

/**
 * Finds a document by id.
 *
 * @param {string} id The document's id (`<body data-doc="...">`).
 * @returns {object|undefined} The document.
 */
export const findDocument = id => documents.find(doc => doc.id === id);
