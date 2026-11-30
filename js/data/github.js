'use strict';

/**
 * A snapshot of the GitHub data per repository, read from GitHub's API on 2026-11-30. The website
 * reads the live data from GitHub itself (`js/services/github.js`); this snapshot is shown until it
 * arrives, and whenever GitHub cannot be reached. `isSample: true` would make the page say the
 * numbers are sample data. Update it now and then (it only needs to be roughly right).
 *
 * Per repository: `stars`, `forks`, `language`, `pushedAt` (last push, `YYYY-MM-DD`), `commits`.
 */
export const github = {
    isSample: false,
    updatedAt: '2026-11-30',
    repositories: {
        'galvezsh/galvezsh.github.io': { stars: 1, forks: 0, language: 'JavaScript', pushedAt: '2026-11-30', commits: 36 },
        'galvezsh/Kinobu': { stars: 1, forks: 0, language: 'Python', pushedAt: '2026-11-26', commits: 12 },
        'galvezsh/OMVE': { stars: 1, forks: 0, language: 'Shell', pushedAt: '2026-11-30', commits: 63 },
        'galvezsh/RickAndMortyDB': { stars: 0, forks: 0, language: 'Kotlin', pushedAt: '2025-07-03', commits: 17 },
        'galvezsh/Notifier': { stars: 0, forks: 0, language: 'Java', pushedAt: '2025-11-28', commits: 6 },
        'galvezsh/HTW10': { stars: 0, forks: 0, language: 'PowerShell', pushedAt: '2026-11-30', commits: 1 },
        'galvezsh/Clean11': { stars: 0, forks: 0, language: 'PowerShell', pushedAt: '2026-11-30', commits: 1 }
    }
};
