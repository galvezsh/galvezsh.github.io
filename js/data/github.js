'use strict';

/**
 * GitHub data per repository, shown on project cards and pages. For now it is SAMPLE data, typed
 * by hand to see the design (`isSample: true` makes the page say so). A local tool will write this
 * file from GitHub (`gh api`), so the site itself never calls GitHub.
 *
 * Per repository: `stars`, `forks`, `language`, `pushedAt` (last push, `YYYY-MM-DD`), `commits`.
 */
export const github = {
    isSample: true,
    updatedAt: '2026-11-30',
    repositories: {
        'galvezsh/galvezsh.github.io': { stars: 3, forks: 0, language: 'JavaScript', pushedAt: '2026-11-22', commits: 148 },
        'galvezsh/RickAndMortyDB': { stars: 2, forks: 1, language: 'Kotlin', pushedAt: '2025-06-28', commits: 41 },
        'galvezsh/Kinobu': { stars: 0, forks: 0, language: 'Shell', pushedAt: '2026-11-26', commits: 96 }
    }
};
