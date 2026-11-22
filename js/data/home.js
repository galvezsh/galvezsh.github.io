'use strict';

import { site } from './site.js';

/**
 * The structure of the home page. Texts live in the locales under `home.<section>.items.<id>`;
 * names of technologies and products are the same in every language, so they stay here.
 */

/** True while working, false while looking for a job (the badge next to the greeting). */
export const workState = true;

/** The links under the greeting. */
export const contacts = [
    { label: 'LinkedIn', icon: 'linkedin', href: site.links.linkedin },
    { label: 'GitHub', icon: 'github', href: site.links.github },
    { label: 'Email', icon: 'envelope', href: site.links.email },
    { label: 'Curriculum Vitae | Android - KMP', icon: 'fileDown', href: site.links.cvMultiplatform },
    { label: 'Curriculum Vitae | SpringBoot', icon: 'fileDown', href: site.links.cvBackend }
];

/** Work experience, newest first. */
export const experience = ['e6', 'e5', 'e4', 'e3', 'e2', 'e1'];

/** The tech stack: groups (title `home.stack.groups.<id>.title`) and items (`...items.<id>`). */
export const stack = [
    {
        id: 'g1', icon: 'code', items: [
            ['i1', 'java.svg', 'Java'], ['i2', 'kotlin.svg', 'Kotlin'], ['i3', 'python.svg', 'Python'],
            ['i4', 'html5.svg', 'HTML'], ['i5', 'css3.svg', 'CSS'], ['i6', 'javascript.svg', 'JavaScript'],
            ['i7', 'php.svg', 'PHP'], ['i8', 'sql.svg', 'SQL - PL/SQL'], ['i9', 'powershell.svg', 'Powershell - Shell Script']
        ]
    },
    {
        id: 'g2', icon: 'mobile', items: [
            ['i1', 'kotlin.svg', 'Kotlin multiplatform'], ['i2', 'jetpackcompose.svg', 'Compose Multiplatform'],
            ['i3', 'jetpackcompose.svg', 'Jetpack Compose'], ['i4', 'android.svg', 'Dagger Hilt'], ['i5', 'koin.svg', 'Koin'],
            ['i6', 'android.svg', 'MVVM + Clean Architecture'], ['i7', 'android.svg', 'SOLID - DRY'],
            ['i8', 'jetpackcompose.svg', 'Compose Navigation'], ['i9', 'sql.svg', 'Room']
        ]
    },
    {
        id: 'g3', icon: 'tools', items: [
            ['i1', 'git.svg', 'Git'], ['i2', 'vscode.svg', 'VS Code'], ['i3', 'androidstudio.svg', 'Android Studio'],
            ['i4', 'intellij.svg', 'IntelliJ IDEA'], ['i5', 'pycharm.svg', 'PyCharm'], ['i6', 'phpstorm.svg', 'PhpStorm'],
            ['i7', 'docker.svg', 'Docker'], ['i8', 'figma.svg', 'Figma']
        ]
    },
    {
        id: 'g4', icon: 'brain', items: [
            ['i1', 'ia.svg', 'Claude Code CLI'], ['i2', 'ia.svg', 'ChatGPT'], ['i3', 'ia.svg', 'GitHub Copilot'], ['i4', 'ia.svg', 'Google Stitch']
        ]
    },
    {
        id: 'g5', icon: 'puzzle', items: [
            ['i1', 'firebase.svg', 'Firebase'], ['i2', 'spring.svg', 'Spring Boot'], ['i3', 'hibernate.svg', 'Hibernate'],
            ['i4', 'react.svg', 'React'], ['i5', 'cakephp.svg', 'CakePHP'], ['i6', 'django.svg', 'Django']
        ]
    },
    {
        id: 'g6', icon: 'database', items: [
            ['i1', 'mysql.svg', 'MySQL'], ['i2', 'mariadb.svg', 'MariaDB'], ['i3', 'mongodb.svg', 'MongoDB'], ['i4', 'postgresql.svg', 'PostgreSQL']
        ]
    }
].map(group => ({ ...group, items: group.items.map(([id, image, name]) => ({ id, image, name })) }));

/** Additional knowledge: a summary and a "Know more" window (`home.knowledge.items.<id>`). */
export const knowledge = ['microinformatics', 'cybersecurity'];

/** Education, newest first. */
export const education = ['e3', 'e2', 'e1'];

/** Certifications, newest first, with their PDF. */
export const certifications = [
    { id: 'c4', link: '/resources/documents/ai_cert.pdf' },
    { id: 'c3', link: '/resources/documents/wordpress_2_cert.pdf' },
    { id: 'c2', link: '/resources/documents/wordpress_1_cert.pdf' },
    { id: 'c1', link: '/resources/documents/arduino_cert.pdf' }
];

/** Projects, newest first. */
export const projects = [
    {
        id: 'p2',
        techs: [
            { label: 'HTML', icon: 'html5' }, { label: 'CSS', icon: 'css3' }, { label: 'JavaScript', icon: 'javascript' },
            { label: 'Object-Oriented Programming', icon: 'code' }, { label: 'Multi-language', icon: 'language' }
        ],
        images: [{ src: '/resources/images/digitalvoid/image_1.webp', kind: 'full' }],
        repository: `${site.links.github}/galvezsh.github.io`
    },
    {
        id: 'p1',
        techs: ['Kotlin multiplatform', 'Jetpack Compose', 'MVVM + Clean Architecture', 'Dagger Hilt', 'Retrofit', 'Paging 3']
            .map(label => ({ label, icon: 'android' })),
        images: [1, 2, 3, 4, 5, 6, 7, 8].map(number => ({ src: `/resources/images/rickandmorty/image_${number}.webp`, kind: 'screenshot' })),
        repository: `${site.links.github}/RickAndMortyDB`
    }
];
