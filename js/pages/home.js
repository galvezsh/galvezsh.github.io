'use strict';

import { createElement } from '../core/dom.js';
import createHeader from '../components/header.js';
import createFooter from '../components/footer.js';
import createHeroSection from '../sections/hero.js';
import createExperienceSection from '../sections/experience.js';
import createFeaturedSection from '../sections/featured.js';
import createSkillsSection from '../sections/skills.js';
import createEducationSection from '../sections/education.js';
import createContactCallToAction from '../sections/contactCallToAction.js';

/** The sections of the home page, in order: to reorder them or add one, change this list. */
const SECTIONS = [
    createHeroSection,
    createExperienceSection,
    createFeaturedSection,
    createSkillsSection,
    createEducationSection,
    createContactCallToAction
];

/** The home page (`/`). */
const homePage = {
    title: context => context.translate( 'meta.homeTitle', { name: context.site.name } ),

    /**
     * Draws the page.
     *
     * @param {object} context - The app context.
     * @returns {HTMLElement[]} The page.
     */
    render( context ) {
        const sections = SECTIONS.map( createSection => createSection( context ) );

        return [
            ...createHeader( context ),
            createElement( 'main', { id: 'main', tabindex: '-1' }, sections ),
            createFooter( context )
        ];
    }
};

export default homePage;
