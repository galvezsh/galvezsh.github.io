'use strict';

import { site } from './site.js';

/**
 * About the author: the home page's hero and what it links to. Texts are in `home.*`.
 */

/** True while working, false while looking for a job (the badge in the hero). */
export const isWorking = true;

/** The photo shown in the hero. */
export const photo = '/assets/images/profile.webp';

/** Where to find the author (the hero's icons). */
export const contacts = [
    { label: 'GitHub', icon: 'github', href: site.links.github },
    { label: 'LinkedIn', icon: 'linkedin', href: site.links.linkedin },
    { label: 'Email', icon: 'envelope', href: site.links.email }
];

/** The CVs (curriculum vitae) to download: the label is `home.hero.cv.<id>`. */
export const curriculums = [
    { id: 'multiplatform', href: '/assets/documents/cv_multiplatform.pdf' },
    { id: 'backend', href: '/assets/documents/cv_backend.pdf' }
];

/**
 * The quick facts under the hero: a big value and its label (`home.facts.<id>.value` and
 * `.label`); the value of `projects` is the number of projects.
 */
export const facts = [ 'years', 'english', 'projects', 'place' ];

/** What the author does best (texts: `contact.strengths.<id>`). */
export const strengths = [
    { id: 'endToEnd', icon: 'layers' },
    { id: 'clean', icon: 'code' },
    { id: 'explain', icon: 'book' },
    { id: 'learn', icon: 'sparkles' }
];

/** Soft skills, from the CVs (texts: `contact.skills.<id>`). */
export const softSkills = [ 'teamwork', 'communication', 'problemSolving', 'creativity', 'adaptability', 'proactivity', 'timeManagement', 'learning' ];

/** What the author is open to (texts: `contact.open.items.<id>`). */
export const openTo = [
    { id: 'jobs', icon: 'briefcase' },
    { id: 'freelance', icon: 'laptopCode' },
    { id: 'collab', icon: 'github' },
    { id: 'talks', icon: 'shield' }
];

/** Additional knowledge (texts: `home.knowledge.items.<id>`). */
export const knowledge = [
    { id: 'microinformatics', icon: 'server' },
    { id: 'cybersecurity', icon: 'shield' }
];
