'use strict';

/**
 * The tech stack: three groups (title `home.stack.groups.<id>`) with only the main technologies.
 * Names of technologies are the same in every language, so they stay here; the logos are in
 * `assets/stack/`.
 */
export const stack = [
    {
        id: 'development', icon: 'code', items: [
            [ 'java.svg', 'Java' ], [ 'kotlin.svg', 'Kotlin' ], [ 'python.svg', 'Python' ], [ 'html5.svg', 'HTML' ],
            [ 'css3.svg', 'CSS' ], [ 'javascript.svg', 'JavaScript' ], [ 'kotlinmultiplatform.svg', 'Kotlin Multiplatform' ],
            [ 'jetpackcompose.svg', 'Compose Multiplatform' ], [ 'jetpackcompose.svg', 'Jetpack Compose' ],
            [ 'spring.svg', 'Spring Boot' ], [ 'hibernate.svg', 'Hibernate' ], [ 'firebase.svg', 'Firebase' ]
        ]
    },
    {
        id: 'data', icon: 'database', items: [
            [ 'mysql.svg', 'MySQL' ], [ 'mariadb.svg', 'MariaDB' ], [ 'postgresql.svg', 'PostgreSQL' ],
            [ 'git.svg', 'Git' ], [ 'docker.svg', 'Docker' ]
        ]
    },
    {
        id: 'ai', icon: 'sparkles', items: [
            [ 'ia.svg', 'Claude Code' ], [ 'ia.svg', 'Antigravity' ], [ 'ia.svg', 'GitHub Copilot' ]
        ]
    }
].map( group => ( {
    ...group,
    items: group.items.map( ( [ logoFile, name ] ) => ( { image: `/assets/stack/${ logoFile }`, name } ) )
} ) );
