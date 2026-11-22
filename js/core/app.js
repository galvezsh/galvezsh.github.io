'use strict';

import { createStore } from './store.js';
import { createTranslator, detectLocale, languages } from './i18n.js';
import { applyMode, modes, onSystemSchemeChange } from './theme.js';
import { observeReveals } from './reveal.js';
import { createToaster } from '../components/toast.js';
import { createModal } from '../components/modal.js';
import { showVoid } from '../components/void.js';
import { site } from '../data/site.js';

/**
 * The engine: holds the state (language, mode, first visit), renders a page and keeps it in sync.
 *
 * A page is `{ title(t), render(ctx) }`; `render` returns the nodes to mount in `#app`. Changing the
 * language renders the page again (no reload); changing the mode only switches `data-scheme` on
 * `<html>`, and components that show the choice update themselves through `ctx.watch`.
 */
export default class App {
    /**
     * @param {object} options
     * @param {HTMLElement} options.root The element the page is mounted in.
     * @param {object} options.page The page to render.
     */
    constructor({ root, page }) {
        this.root = root;
        this.page = page;
        this.cleanups = [];
        this.renderId = 0;
        this.t = null;

        this.store = createStore(
            { locale: detectLocale(), mode: 'system', visited: false, scheme: 'dark' },
            { storageKey: site.storageKey, persist: ['locale', 'mode', 'visited'], validate: App.validate }
        );
        this.toast = createToaster(key => (this.t ? this.t(key) : key));
        this.modal = createModal(key => (this.t ? this.t(key) : key));

        this.store.set(App.fromUrl());
        this.applyLook();
        onSystemSchemeChange(() => this.applyLook());
        this.store.subscribe((state, changed) => {
            if (changed.includes('mode')) this.applyLook();
            if (changed.includes('locale')) this.render();
        });

        this.render()
            .catch(error => console.error('[app] The page could not be rendered:', error))
            .finally(() => {
                document.documentElement.dataset.ready = '';
                // Transitions only from the second frame on: the first paint never animates
                requestAnimationFrame(() => requestAnimationFrame(() => { document.documentElement.dataset.animate = ''; }));
                this.firstVisit();
            });
    }

    /**
     * Drops saved values this version does not know (a removed language, an old mode).
     *
     * @param {object} saved The saved state.
     * @returns {object} Only the valid values.
     */
    static validate(saved) {
        const valid = {};
        if (saved.locale in languages) valid.locale = saved.locale;
        if (modes.includes(saved.mode)) valid.mode = saved.mode;
        if (typeof saved.visited === 'boolean') valid.visited = saved.visited;
        return valid;
    }

    /**
     * Reads a choice from the address, so a link can open the site in a given look:
     * `?mode=light&lang=en`. Invalid values are ignored.
     *
     * @returns {object} The valid values found.
     */
    static fromUrl() {
        const params = new URLSearchParams(window.location.search);
        return App.validate({ mode: params.get('mode'), locale: params.get('lang') });
    }

    /** Applies the chosen mode and records the scheme actually shown. */
    applyLook() {
        this.store.set({ scheme: applyMode(this.store.get().mode) });
    }

    /** "Welcome to the void": shown once, on the first visit. */
    firstVisit() {
        if (this.store.get().visited) return;
        this.store.set({ visited: true });
        showVoid();
    }

    /**
     * What every component receives.
     *
     * @param {Function} t The translator.
     * @returns {object} `t`, `site`, `state()`, `set(patch)`, `watch(listener)`, `toast`, `modal` and `reset()`.
     */
    context(t) {
        return {
            t,
            site,
            state: () => this.store.get(),
            set: patch => this.store.set(patch),
            toast: this.toast,
            modal: this.modal,

            /** Forgets the visitor's choices and loads the page again, as on a first visit. */
            reset: () => {
                this.store.clear();
                window.location.reload();
            },

            /**
             * Runs a listener now and after every change, until the page renders again.
             *
             * @param {(state: object, changed: string[]) => void} listener The listener.
             */
            watch: listener => {
                listener(this.store.get(), ['*']);
                this.cleanups.push(this.store.subscribe(listener));
            }
        };
    }

    /**
     * Renders the page in the current language (loading it first if needed). When the language
     * changes again while one is loading, only the last one is rendered.
     *
     * @returns {Promise<void>} Resolves once the page is on screen.
     */
    async render() {
        const renderId = ++this.renderId;
        const t = await createTranslator(this.store.get().locale);
        if (renderId !== this.renderId) return;

        this.t = t;
        for (const cleanup of this.cleanups.splice(0)) cleanup();
        this.root.replaceChildren(...this.page.render(this.context(t)));
        this.cleanups.push(observeReveals(this.root));

        document.documentElement.lang = t.code;
        document.title = `${t('site.name')}: ${this.page.title(t)}`;
    }
}
