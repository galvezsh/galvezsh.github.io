'use strict';

import { createElement } from '../core/dom.js';
import createIcon from '../components/icon.js';
import { createCard, createSection } from '../components/ui.js';
import { stack } from '../data/stack.js';
import { knowledge } from '../data/profile.js';

/**
 * Creates the "what I can do" section: the tech stack (one panel per group, each technology with
 * its logo) and, under it, the additional knowledge (microinformatics, cybersecurity).
 *
 * @param {object} context - The app context.
 * @returns {HTMLElement} The section.
 */
export default function createSkillsSection( context ) {
    const { translate } = context;

    // One panel per group of technologies
    const stackGroups = stack.map( group => {
        const technologies = group.items.map( technology => createElement( 'li', { class: 'stack__item' },
            createElement( 'img', { src: technology.image, alt: '', width: 20, height: 20, loading: 'lazy' } ),
            technology.name
        ) );

        return createElement( 'section', { class: 'stack__group reveal' },
            createElement( 'h3', { class: 'stack__title' }, createIcon( group.icon, { size: 18 } ), translate( `home.stack.groups.${ group.id }` ) ),
            createElement( 'ul', { class: 'stack__items' }, technologies )
        );
    } );

    // One card per field of knowledge
    const knowledgeCards = knowledge.map( field => {
        const fieldText = key => translate( `home.knowledge.items.${ field.id }.${ key }` );

        return createCard( {
            icon: field.icon,
            title: fieldText( 'title' ),
            text: [ fieldText( 'summary' ), fieldText( 'detail' ) ]
        } );
    } );

    return createSection( { id: 'skills', eyebrow: translate( 'home.skills.eyebrow' ), title: translate( 'home.skills.title' ), lead: translate( 'home.skills.lead' ) },
        createElement( 'div', { class: 'stack' }, stackGroups ),
        createElement( 'div', { class: 'grid grid--two skills__knowledge' }, knowledgeCards )
    );
}
