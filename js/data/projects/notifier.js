'use strict';

/**
 * Notifier: a small REST API for reminders in Java (OpenLiberty, MicroProfile, Jakarta EE), with
 * hexagonal architecture and DDD. Made as a demonstration for a colleague.
 */
export default {
    id: 'notifier',
    categories: [ 'backend' ],
    techs: [ 'java', 'jakartaee', 'microprofile', 'openliberty', 'mysql', 'maven' ],
    status: 'done',
    featured: false,
    start: '2025-11',
    end: '2025-11',
    repository: { name: 'galvezsh/Notifier' },
    links: [],
    cover: null,
    gallery: [],
    article: [
        {
            id: 'what', index: 'index.what', title: 'index.what',
            blocks: [ { callout: 'demo' }, { text: 'content.what' } ]
        },
        {
            id: 'architecture', index: 'index.architecture', title: 'titles.architecture',
            blocks: [ { text: 'content.architecture' } ]
        },
        {
            id: 'api', index: 'index.api', title: 'titles.api',
            blocks: [
                { text: 'content.api' },
                {
                    commands: 'endpoints',
                    items: [
                        { id: 'list', command: 'GET /reminders' },
                        { id: 'get', command: 'GET /reminders/{id}' },
                        { id: 'create', command: 'POST /reminders' },
                        { id: 'replace', command: 'PUT /reminders/{id}' },
                        { id: 'status', command: 'PATCH /reminders/{id}/status' },
                        { id: 'delete', command: 'DELETE /reminders/{id}' }
                    ]
                }
            ]
        }
    ]
};
