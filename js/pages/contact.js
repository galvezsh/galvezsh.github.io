'use strict';

import { createElement, formatText } from '../core/dom.js';
import createHeader from '../components/header.js';
import createFooter from '../components/footer.js';
import createIcon from '../components/icon.js';
import createLogo from '../components/logo.js';
import { createButton, createChip, createSection } from '../components/ui.js';
import { curriculums, openTo, softSkills, strengths, isWorking } from '../data/profile.js';

/**
 * The contact page (`/contact/`): how to reach the author, what they are open to, what they do
 * best and how they work.
 */
const contactPage = {
    title: context => context.translate( 'meta.contactTitle', { name: context.site.name } ),

    /**
     * Draws the page.
     *
     * @param {object} context - The app context.
     * @returns {HTMLElement[]} The page.
     */
    render( context ) {
        const content = createElement( 'main', { id: 'main', tabindex: '-1' },
            createContactIntroduction( context ),
            createStrengthsSection( context ),
            createSoftSkillsSection( context )
        );

        return [ ...createHeader( context ), content, createFooter( context ) ];
    }
};

/**
 * Creates the opening: the invitation, the email (with a copy button), the profiles and the CVs,
 * and next to it the box "open to".
 *
 * @param {object} context - The app context.
 * @returns {HTMLElement} The section.
 */
function createContactIntroduction( context ) {
    const { translate } = context;

    const availabilityBadge = createElement( 'p', { class: 'badge' },
        createElement( 'span', { class: [ 'badge__dot', isWorking && 'badge__dot--busy' ], 'aria-hidden': 'true' } ),
        translate( isWorking ? 'contact.statusWorking' : 'contact.statusAvailable' )
    );

    const curriculumButtons = curriculums.map( curriculum => createButton( {
        label: translate( `home.hero.cv.${ curriculum.id }` ),
        href: curriculum.href,
        icon: 'fileDown',
        variant: 'ghost',
        external: true
    } ) );

    const textSide = createElement( 'div', { class: 'contact__copy' },
        availabilityBadge,
        createElement( 'h1', { id: 'contact-title' }, translate( 'contact.title' ) ),
        createElement( 'p', { class: 'lead' }, formatText( translate( 'contact.lead' ) ) ),
        createEmailCard( context ),
        createProfileLinks( context ),
        createElement( 'div', { class: 'hero__actions' }, curriculumButtons )
    );

    return createElement( 'section', { class: 'section section--first contact', 'aria-labelledby': 'contact-title' },
        createElement( 'div', { class: 'container contact__inner' }, textSide, createOpenToBox( context ) )
    );
}

/**
 * Creates the card with the email address and a button that copies it.
 *
 * @param {object} context - The app context.
 * @returns {HTMLElement} The card.
 */
function createEmailCard( context ) {
    const { translate, site } = context;
    const emailAddress = site.links.email.replace( 'mailto:', '' );

    /** Copies the address and says so; if the browser does not allow it, opens the mail app. */
    async function copyEmailAddress() {
        try {
            await navigator.clipboard.writeText( emailAddress );
            context.showToast( translate( 'contact.copied' ) );
        } catch {
            window.location.href = site.links.email;
        }
    }

    const copyButton = createElement( 'button', {
        class: 'icon-button',
        type: 'button',
        'aria-label': translate( 'contact.copy' ),
        title: translate( 'contact.copy' ),
        onClick: copyEmailAddress
    }, createIcon( 'copy', { size: 18 } ) );

    return createElement( 'div', { class: 'mail-card' },
        createElement( 'span', { class: 'mail-card__icon' }, createIcon( 'envelope', { size: 22 } ) ),
        createElement( 'div', { class: 'mail-card__text' },
            createElement( 'p', { class: 'mail-card__label' }, translate( 'contact.emailLabel' ) ),
            createElement( 'a', { class: 'mail-card__address', href: site.links.email }, emailAddress )
        ),
        copyButton
    );
}

/**
 * Creates the links to LinkedIn and GitHub, each with a short description.
 *
 * @param {object} context - The app context.
 * @returns {HTMLElement} The list.
 */
function createProfileLinks( context ) {
    const { translate, site } = context;

    const profiles = [
        { icon: 'linkedin', name: 'LinkedIn', description: translate( 'contact.channels.linkedin' ), href: site.links.linkedin },
        { icon: 'github', name: 'GitHub', description: translate( 'contact.channels.github' ), href: site.links.github }
    ];

    const items = profiles.map( profile => createElement( 'li', null,
        createElement( 'a', { class: 'channel', href: profile.href, target: '_blank', rel: 'noopener' },
            createIcon( profile.icon, { size: 22 } ),
            createElement( 'span', null,
                createElement( 'strong', null, profile.name ),
                createElement( 'small', null, profile.description )
            ),
            createIcon( 'external', { size: 16 } )
        )
    ) );

    return createElement( 'ul', { class: 'channels' }, items );
}

/**
 * Creates the box "open to": job offers, freelance projects, collaborations and talks.
 *
 * @param {object} context - The app context.
 * @returns {HTMLElement} The box.
 */
function createOpenToBox( context ) {
    const { translate } = context;

    const items = openTo.map( option => createElement( 'li', null,
        createElement( 'span', { class: 'open-to__icon' }, createIcon( option.icon, { size: 18 } ) ),
        createElement( 'span', null,
            createElement( 'strong', null, translate( `contact.open.items.${ option.id }.title` ) ),
            createElement( 'small', null, translate( `contact.open.items.${ option.id }.text` ) )
        )
    ) );

    return createElement( 'aside', { class: 'open-to', 'aria-labelledby': 'open-title' },
        createLogo( { spin: true, className: 'open-to__logo' } ),
        createElement( 'h2', { id: 'open-title' }, translate( 'contact.open.title' ) ),
        createElement( 'p', null, translate( 'contact.open.lead' ) ),
        createElement( 'ul', null, items )
    );
}

/**
 * Creates the section "why work with me": one card per strength.
 *
 * @param {object} context - The app context.
 * @returns {HTMLElement} The section.
 */
function createStrengthsSection( context ) {
    const { translate } = context;

    const cards = strengths.map( strength => createElement( 'article', { class: 'card reveal' },
        createElement( 'span', { class: 'card__icon' }, createIcon( strength.icon, { size: 22 } ) ),
        createElement( 'h3', { class: 'card__title' }, translate( `contact.strengths.${ strength.id }.title` ) ),
        createElement( 'p', { class: 'card__text' }, formatText( translate( `contact.strengths.${ strength.id }.text` ) ) )
    ) );

    return createSection( { id: 'strengths', eyebrow: translate( 'contact.strengthsEyebrow' ), title: translate( 'contact.strengthsTitle' ) },
        createElement( 'div', { class: 'strengths' }, cards )
    );
}

/**
 * Creates the section "how I work": the soft skills as chips.
 *
 * @param {object} context - The app context.
 * @returns {HTMLElement} The section.
 */
function createSoftSkillsSection( context ) {
    const { translate } = context;

    const chips = softSkills.map( skillId => createElement( 'li', null, createChip( translate( `contact.skills.${ skillId }` ), { icon: 'check' } ) ) );

    return createSection( {
        id: 'how-i-work',
        eyebrow: translate( 'contact.workEyebrow' ),
        title: translate( 'contact.workTitle' ),
        lead: translate( 'contact.workLead' ),
        className: 'section--tight'
    }, createElement( 'ul', { class: 'skills-cloud reveal' }, chips ) );
}

export default contactPage;
