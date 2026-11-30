'use strict';

import { createElement, formatText } from '../core/dom.js';
import createIcon from '../components/icon.js';
import createTypewriter from '../components/typewriter.js';
import { createButton } from '../components/ui.js';
import { contacts, curriculums, facts, photo, isWorking } from '../data/profile.js';
import { projects } from '../data/projects/index.js';

/**
 * Creates the opening of the home page: availability, greeting, role, the main buttons, the
 * contact links, the photo with its terminal, and a strip of quick facts underneath.
 *
 * @param {object} context - The app context.
 * @returns {HTMLElement} The section.
 */
export default function createHeroSection( context ) {
    const { translate } = context;

    const heroContent = createElement( 'div', { class: 'hero__inner' },
        createIntroduction( context ),
        createPortrait( context )
    );

    return createElement( 'section', { class: 'hero', 'aria-labelledby': 'hero-title' },
        createElement( 'div', { class: 'container' },
            heroContent,
            createFactsStrip( translate )
        )
    );
}

/**
 * Creates the text side: availability badge, greeting, role, introduction, buttons and links.
 *
 * @param {object} context - The app context.
 * @returns {HTMLElement} The text side.
 */
function createIntroduction( context ) {
    const { translate } = context;

    // Am I working or looking for a job?
    const availabilityBadge = createElement( 'p', { class: 'badge' },
        createElement( 'span', { class: [ 'badge__dot', isWorking && 'badge__dot--busy' ], 'aria-hidden': 'true' } ),
        translate( isWorking ? 'home.hero.working' : 'home.hero.available' )
    );

    // "Hi, I'm Alberto Gálvez"
    const greeting = createElement( 'h1', { id: 'hero-title', class: 'hero__title' },
        translate( 'home.hero.hello' ), ' ',
        createElement( 'span', { class: 'hero__accent' }, translate( 'home.hero.name' ) )
    );

    // Projects and the two CVs
    const projectsButton = createButton( {
        label: translate( 'home.hero.projects', { count: projects.length } ),
        href: '/projects/',
        icon: 'grid'
    } );

    const curriculumButtons = curriculums.map( curriculum => createButton( {
        label: translate( `home.hero.cv.${ curriculum.id }` ),
        href: curriculum.href,
        icon: 'fileDown',
        variant: 'ghost',
        external: true
    } ) );

    // GitHub, LinkedIn and email, as round icons
    const contactLinks = contacts.map( contact => {
        const isWebAddress = contact.href.startsWith( 'http' );

        return createElement( 'li', null,
            createElement( 'a', {
                class: 'icon-button',
                href: contact.href,
                target: isWebAddress ? '_blank' : null,
                rel: 'noopener',
                'aria-label': contact.label,
                title: contact.label
            }, createIcon( contact.icon, { size: 18 } ) )
        );
    } );

    return createElement( 'div', { class: 'hero__copy' },
        availabilityBadge,
        greeting,
        createElement( 'p', { class: 'hero__role' }, translate( 'home.hero.role' ) ),
        createElement( 'p', { class: 'lead hero__lead' }, formatText( translate( 'home.hero.lead' ) ) ),
        createElement( 'div', { class: 'hero__actions' }, projectsButton, curriculumButtons ),
        createElement( 'ul', { class: 'hero__contacts', 'aria-label': translate( 'home.hero.contacts' ) }, contactLinks )
    );
}

/**
 * Creates the photo side: the photo inside a turning ring, and the terminal that types by itself.
 *
 * @param {object} context - The app context.
 * @returns {HTMLElement} The photo side.
 */
function createPortrait( context ) {
    const { translate, site } = context;

    const portrait = createElement( 'div', { class: 'portrait' },
        createElement( 'span', { class: 'portrait__ring', 'aria-hidden': 'true' } ),
        createElement( 'img', { class: 'portrait__photo', src: photo, alt: translate( 'home.hero.photo' ), width: 532, height: 532 } )
    );

    const typewriter = createTypewriter( context, {
        beginning: translate( 'home.hero.terminal.beginning' ),
        endings: translate( 'home.hero.terminal.endings' )
    } );

    const terminal = createElement( 'p', { class: 'hero__terminal', 'aria-hidden': 'true' },
        createElement( 'span', { class: 'hero__prompt' }, `${ site.handle }@void:~$` ), ' ',
        typewriter
    );

    return createElement( 'div', { class: 'hero__visual' }, portrait, terminal );
}

/**
 * Creates the strip of quick facts (years of experience, English level, projects, city).
 *
 * @param {Function} translate - The translation function.
 * @returns {HTMLElement} The strip.
 */
function createFactsStrip( translate ) {
    const factItems = facts.map( factId => {
        const value = factId === 'projects' ? String( projects.length ) : translate( `home.facts.${ factId }.value` );

        return createElement( 'div', { class: 'facts__item' },
            createElement( 'dt', null, translate( `home.facts.${ factId }.label` ) ),
            createElement( 'dd', null, value )
        );
    } );

    return createElement( 'dl', { class: 'facts' }, factItems );
}
