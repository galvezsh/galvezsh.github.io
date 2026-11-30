'use strict';

import { createStore } from './store.js';
import { createTranslator, detectLanguage, languages } from './i18n.js';
import { applyTheme, findTheme, modes, onSystemSchemeChange } from './theme.js';
import { revealOnScroll } from './reveal.js';
import { createToaster } from '../components/toast.js';
import { themes, defaultThemeId } from '../data/themes.js';
import { site } from '../data/site.js';
import { CACHE_KEY as GITHUB_CACHE_KEY } from '../services/github.js';

/**
 * The engine: it keeps the visitor's choices (language, mode, theme), draws the page and keeps it
 * up to date.
 *
 * A page is an object with:
 * - `title` and `description`: text keys, or functions `(context) => text`.
 * - `extraTextFiles( urlParameters )` (optional): extra language files the page needs, such as a
 *   project's article.
 * - `render( context )`: returns the elements to show.
 *
 * Changing the language draws the page again (without reloading it). Changing the mode only
 * rewrites the CSS colour variables, and the components that show the choice update themselves
 * through `context.watchState`.
 */
export default class App {

    /**
     * Starts the engine and draws the page.
     *
     * @param {object} options
     * @param {HTMLElement} options.rootElement - The element the page is drawn in.
     * @param {object} options.page - The page to draw.
     */
    constructor( { rootElement, page } ) {
        this.rootElement = rootElement;
        this.page = page;
        this.urlParameters = new URLSearchParams( window.location.search );
        this.cleanupFunctions = [];
        this.renderCount = 0;
        this.showToast = createToaster();

        // The visitor's choices, saved in the browser
        this.store = createStore(
            { language: detectLanguage(), mode: 'system', theme: defaultThemeId, scheme: 'dark' },
            { storageKey: site.storageKey, keysToSave: [ 'language', 'mode', 'theme' ], cleanSavedState: App.keepValidChoices }
        );
        this.store.setState( App.readChoicesFromUrl( this.urlParameters ) );

        // Colours now, and again whenever the mode, the theme or the system's scheme changes
        this.applyColours();
        onSystemSchemeChange( () => this.applyColours() );

        this.store.subscribe( ( state, changedKeys ) => {
            if ( changedKeys.includes( 'mode' ) || changedKeys.includes( 'theme' ) ) {
                this.applyColours();
            }

            if ( changedKeys.includes( 'language' ) ) {
                this.render();
            }
        } );

        // First drawing; the page stays hidden (CSS) until it is ready, so it never flashes
        this.render()
            .catch( error => console.error( '[app] The page could not be drawn:', error ) )
            .finally( () => this.markAsReady() );
    }

    /**
     * Drops saved choices this version does not know (an old theme, a removed language).
     *
     * @param {object} savedChoices - The saved choices.
     * @returns {object} Only the valid ones.
     */
    static keepValidChoices( savedChoices ) {
        const validChoices = {};

        if ( savedChoices.language in languages ) {
            validChoices.language = savedChoices.language;
        }

        if ( modes.includes( savedChoices.mode ) ) {
            validChoices.mode = savedChoices.mode;
        }

        if ( themes.some( theme => theme.id === savedChoices.theme ) ) {
            validChoices.theme = savedChoices.theme;
        }

        return validChoices;
    }

    /**
     * Reads choices from the address, so a link can open the page in a given language or mode:
     * `?lang=en&mode=light`. Invalid values are ignored.
     *
     * @param {URLSearchParams} urlParameters - The address's parameters.
     * @returns {object} The valid choices found.
     */
    static readChoicesFromUrl( urlParameters ) {
        return App.keepValidChoices( {
            language: urlParameters.get( 'lang' ),
            mode: urlParameters.get( 'mode' ),
            theme: urlParameters.get( 'theme' )
        } );
    }

    /** Applies the chosen theme and mode, and remembers which scheme is shown. */
    applyColours() {
        const { theme, mode } = this.store.getState();
        const scheme = applyTheme( theme, mode );

        this.store.setState( { scheme } );
    }

    /** Shows the page and turns on the CSS transitions (only after the first drawing). */
    markAsReady() {
        document.documentElement.dataset.ready = '';

        requestAnimationFrame( () => {
            document.documentElement.dataset.animate = '';
        } );
    }

    /**
     * Builds the object every component receives.
     *
     * @param {Function} translate - The translation function.
     * @returns {object} The context.
     */
    createContext( translate ) {
        return {
            translate,
            site,
            urlParameters: this.urlParameters,

            /** @returns {object} The current state (language, mode, theme, scheme). */
            getState: () => this.store.getState(),

            /** @param {object} changes - The choices to change. */
            setState: changes => this.store.setState( changes ),

            /** @returns {object} The current theme. */
            getTheme: () => findTheme( this.store.getState().theme ),

            /** @param {string} message - A short message to show for a few seconds. */
            showToast: message => this.showToast( message ),

            /**
             * Runs a function now and after every change of the state, until the page is drawn again.
             *
             * @param {(state: object, changedKeys: string[]) => void} listener - The function.
             */
            watchState: listener => {
                listener( this.store.getState(), [ '*' ] );
                this.cleanupFunctions.push( this.store.subscribe( listener ) );
            },

            /**
             * Registers something to undo when the page is drawn again (a timer, a listener...).
             *
             * @param {() => void} cleanupFunction - The function that undoes it.
             */
            addCleanup: cleanupFunction => this.cleanupFunctions.push( cleanupFunction ),

            /** Forgets the saved choices and GitHub data, and reloads the page as on a first visit. */
            resetPreferences: () => {
                try {
                    localStorage.removeItem( site.storageKey );
                    localStorage.removeItem( GITHUB_CACHE_KEY );
                } catch {
                    // Storage is blocked: nothing was saved.
                }

                window.location.reload();
            }
        };
    }

    /**
     * Draws the page in the current language (loading its texts first). If the language changes
     * again while one is still loading, only the last one is drawn.
     *
     * @returns {Promise<void>} Resolves once the page is on screen.
     */
    async render() {
        const thisRender = ++this.renderCount;

        // Load the texts
        const extraTextFiles = this.page.extraTextFiles?.( this.urlParameters ) ?? [];
        const translate = await createTranslator( this.store.getState().language, extraTextFiles );

        if ( thisRender !== this.renderCount ) {
            return;
        }

        // Undo what the previous drawing left running, then draw
        for ( const cleanupFunction of this.cleanupFunctions.splice( 0 ) ) {
            cleanupFunction();
        }

        const context = this.createContext( translate );
        this.rootElement.replaceChildren( ...this.page.render( context ) );

        // Language, title and description of the document
        const resolveText = value => ( typeof value === 'function' ? value( context ) : translate( value ) );

        document.documentElement.lang = translate.languageCode;
        document.title = resolveText( this.page.title );
        document.querySelector( 'meta[name="description"]' )
            ?.setAttribute( 'content', resolveText( this.page.description ?? 'meta.description' ) );

        // Animations on scroll, and the section named in the address (#contact...)
        this.cleanupFunctions.push( revealOnScroll( this.rootElement ) );

        if ( window.location.hash ) {
            const targetId = decodeURIComponent( window.location.hash.slice( 1 ) );
            document.getElementById( targetId )?.scrollIntoView();
        }
    }
}
