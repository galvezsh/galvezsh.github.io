'use strict';

/**
 * The vocabularies projects are described with, and that the filters offer. Labels of categories
 * and statuses are `projects.categories.<id>` and `projects.statuses.<id>`; technology names are
 * the same in every language, so they stay here (`logo` is a file in `assets/stack/`).
 */

/** Kinds of project, in the order the filter shows them. */
export const categories = [
    { id: 'web', icon: 'layout' },
    { id: 'android', icon: 'mobile' },
    { id: 'backend', icon: 'server' },
    { id: 'systems', icon: 'cpu' },
    { id: 'scripts', icon: 'terminal' }
];

/** Where a project stands. */
export const statuses = [ 'active', 'done', 'paused', 'archived' ];

/** Every technology a project can name. Add one here before using it in a project. */
export const techs = {
    html: { name: 'HTML', logo: 'html5.svg' },
    css: { name: 'CSS', logo: 'css3.svg' },
    javascript: { name: 'JavaScript', logo: 'javascript.svg' },
    java: { name: 'Java', logo: 'java.svg' },
    kotlin: { name: 'Kotlin', logo: 'kotlin.svg' },
    kmp: { name: 'Kotlin Multiplatform', logo: 'kotlinmultiplatform.svg' },
    compose: { name: 'Jetpack Compose', logo: 'jetpackcompose.svg' },
    android: { name: 'Android', logo: 'android.svg' },
    hilt: { name: 'Dagger Hilt', logo: 'android.svg' },
    retrofit: { name: 'Retrofit', logo: 'android.svg' },
    paging: { name: 'Paging 3', logo: 'android.svg' },
    room: { name: 'Room', logo: 'sql.svg' },
    springboot: { name: 'Spring Boot', logo: 'spring.svg' },
    jakartaee: { name: 'Jakarta EE' },
    microprofile: { name: 'MicroProfile' },
    openliberty: { name: 'OpenLiberty' },
    mysql: { name: 'MySQL', logo: 'mysql.svg' },
    maven: { name: 'Maven' },
    python: { name: 'Python', logo: 'python.svg' },
    php: { name: 'PHP', logo: 'php.svg' },
    yaml: { name: 'YAML' },
    kvm: { name: 'KVM' },
    bash: { name: 'Bash', logo: 'powershell.svg' },
    powershell: { name: 'PowerShell', logo: 'powershell.svg' },
    csharp: { name: 'C#' },
    windows: { name: 'Windows' },
    gnome: { name: 'GNOME' },
    ubuntu: { name: 'Ubuntu' },
    linux: { name: 'Linux' },
    docker: { name: 'Docker', logo: 'docker.svg' },
    openmediavault: { name: 'OpenMediaVault' },
    zfs: { name: 'ZFS' },
    claude: { name: 'Claude Code', logo: 'ia.svg' }
};
