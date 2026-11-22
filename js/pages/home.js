'use strict';

import { h, rich } from '../core/dom.js';
import { pill, pills } from '../components/ui.js';
import timeline from '../components/timeline.js';
import stack from '../components/stack.js';
import shelf from '../components/shelf.js';
import projects from '../components/project.js';
import layout, { block } from './layout.js';
import * as data from '../data/home.js';

/**
 * The home page: who I am, experience, stack, knowledge, education, certifications and projects.
 */
export default {
    title: t => t('header.home'),

    /**
     * @param {object} ctx The app context.
     * @returns {HTMLElement[]} The page.
     */
    render(ctx) {
        const { t } = ctx;
        const item = (section, id) => t(`home.${section}.items.${id}`);

        return layout(ctx, 'home',
            block('header',
                h('img', { class: 'avatar', src: '/resources/images/developer.webp', alt: '', width: 80, height: 80 }),
                h('div', { class: 'flex-header' },
                    h('h1', null, t('home.hello')),
                    h('span', null, t(data.workState ? 'home.alreadyWorking' : 'home.readyToWork'))),
                h('p', null, rich(t('home.description'))),
                pills(data.contacts.map(contact => pill(contact)))),

            block('experience', timeline({
                title: t('home.experience.title'), icon: 'briefcase',
                items: data.experience.map(id => ({ ...item('experience', id), title: item('experience', id).name }))
            })),

            block('stack', stack({
                title: t('home.stack.title'), icon: 'layers',
                groups: data.stack.map(group => ({
                    icon: group.icon,
                    title: t(`home.stack.groups.${group.id}.title`),
                    items: group.items.map(entry => ({ ...entry, text: t(`home.stack.groups.${group.id}.items.${entry.id}`) }))
                }))
            })),

            block('knowledge', shelf(ctx, {
                title: t('home.knowledge.title'), icon: 'book',
                items: data.knowledge.map(id => ({ ...item('knowledge', id), more: t('home.knowledge.more') }))
            })),

            block('education', timeline({
                title: t('home.education.title'), icon: 'graduation',
                items: data.education.map(id => ({ ...item('education', id), title: item('education', id).name }))
            })),

            block('certifications', timeline({
                title: t('home.certifications.title'), icon: 'certificate',
                items: data.certifications.map(cert => ({
                    ...item('certifications', cert.id),
                    date: item('certifications', cert.id).subtitle,
                    link: cert.link,
                    linkText: t('home.certifications.linkText')
                }))
            })),

            block('projects', projects({
                title: t('home.projects.title'), icon: 'laptopCode',
                projects: data.projects.map(project => ({
                    ...item('projects', project.id),
                    techs: project.techs,
                    images: project.images,
                    links: [{ label: t('home.projects.github'), href: project.repository, icon: 'github' }]
                }))
            }))
        );
    }
};
