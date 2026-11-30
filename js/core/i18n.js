'use strict';

/**
 * The website's languages, in the order the language menu shows them. `name` is the language's
 * own name and `intlLocale` its tag for the browser's date and number formatters. Each language
 * has a folder `js/locales/<code>/` with `main.js` (the site's texts) and `articles/<id>.js` (each
 * project's article, loaded only on that project's page). Adding a language is that folder and a
 * line here.
 */
export const languages = {
    es: { name: 'Español', intlLocale: 'es-ES' },
    en: { name: 'English', intlLocale: 'en-GB' }
};

/** The language whose texts fill any missing text: Spanish, the reference. */
export const fallbackLanguage = 'es';

/** The language shown to a visitor whose browser asks for none of the available ones. */
export const defaultLanguage = 'en';

/** Language files already loaded, by path (each file is downloaded only once). */
const loadedFiles = new Map();

/**
 * Picks the visitor's language from the browser's preferences.
 *
 * @returns {string} A key of {@link languages}.
 */
export function detectLanguage() {
    const browserLanguages = navigator.languages ?? [ navigator.language ];

    for ( const languageTag of browserLanguages ) {
        const languageCode = String( languageTag ).slice( 0, 2 ).toLowerCase();

        if ( languageCode in languages ) {
            return languageCode;
        }
    }

    return defaultLanguage;
}

/**
 * Creates the translation function for a language, loading its texts first.
 *
 * `translate( 'home.hero.title' )` returns the text at that path; `translate( 'footer.by',
 * { year: 2026 } )` also replaces `{year}`. A missing text falls back to Spanish and then to the
 * key itself (with a warning in the console). Lists and objects are returned as they are.
 *
 * @param {string} requestedLanguage - A key of {@link languages}.
 * @param {string[]} [extraFiles] - Extra files the page needs, such as `articles/homelab`.
 * @returns {Promise<Function>} The `translate` function. It also carries `languageCode`,
 *   `intlLocale` and `exists( key )` (tells whether a text exists).
 */
export async function createTranslator( requestedLanguage, extraFiles = [] ) {
    const languageCode = requestedLanguage in languages ? requestedLanguage : fallbackLanguage;
    const needsFallback = languageCode !== fallbackLanguage;

    const [ texts, fallbackTexts ] = await Promise.all( [
        loadTexts( languageCode, extraFiles ),
        needsFallback ? loadTexts( fallbackLanguage, extraFiles ) : null
    ] );

    /**
     * Finds a text in the language, or in the fallback language.
     *
     * @param {string} key - A path such as `home.hero.title`.
     * @returns {*} The text, or `undefined`.
     */
    function findText( key ) {
        const text = readPath( texts, key );

        if ( text !== undefined || !fallbackTexts ) {
            return text;
        }

        return readPath( fallbackTexts, key );
    }

    /**
     * Returns a text in the current language.
     *
     * @param {string} key - A path such as `home.hero.title`.
     * @param {object} [values] - Values for the `{name}` placeholders in the text.
     * @returns {*} The text (or the list or object stored at that path).
     */
    function translate( key, values ) {
        const text = findText( key );

        if ( text === undefined ) {
            console.warn( `[i18n] Missing text: ${ key }` );
            return key;
        }

        if ( typeof text !== 'string' || !values ) {
            return text;
        }

        return text.replace( /\{(\w+)\}/g, ( placeholder, name ) => ( name in values ? String( values[ name ] ) : placeholder ) );
    }

    translate.languageCode = languageCode;
    translate.intlLocale = languages[ languageCode ].intlLocale;
    translate.exists = key => findText( key ) !== undefined;

    return translate;
}

/**
 * Loads a language's main texts plus the extra files a page asks for. An extra file such as
 * `articles/homelab` is placed at the path `articles.homelab`, so its texts are read as
 * `translate( 'articles.homelab.title' )`.
 *
 * @param {string} languageCode - A key of {@link languages}.
 * @param {string[]} extraFiles - The extra files.
 * @returns {Promise<object>} One object with all the texts.
 */
async function loadTexts( languageCode, extraFiles ) {
    const [ mainTexts, ...extraTexts ] = await Promise.all( [
        loadFile( languageCode, 'main' ),
        ...extraFiles.map( file => loadFile( languageCode, file ) )
    ] );

    const allTexts = { ...mainTexts };

    extraFiles.forEach( ( file, fileIndex ) => {
        const pathParts = file.split( '/' );
        const lastPart = pathParts.pop();

        // Walk down (creating the parts that are missing) and place the file's texts at the end
        let currentLevel = allTexts;
        for ( const part of pathParts ) {
            currentLevel[ part ] = { ...( currentLevel[ part ] ?? {} ) };
            currentLevel = currentLevel[ part ];
        }

        currentLevel[ lastPart ] = extraTexts[ fileIndex ];
    } );

    return allTexts;
}

/**
 * Loads one file of a language. A missing file (a project without an article in that language)
 * gives an empty object.
 *
 * @param {string} languageCode - A key of {@link languages}.
 * @param {string} file - `main` or an extra file such as `articles/homelab`.
 * @returns {Promise<object>} The file's texts.
 */
function loadFile( languageCode, file ) {
    const path = `${ languageCode }/${ file }`;

    if ( !loadedFiles.has( path ) ) {
        const loading = import( `../locales/${ path }.js` )
            .then( module => module.default )
            .catch( () => ( {} ) );

        loadedFiles.set( path, loading );
    }

    return loadedFiles.get( path );
}

/**
 * Reads a dotted path in an object.
 *
 * @param {object} object - The object.
 * @param {string} path - A path such as `home.hero.title`.
 * @returns {*} The value, or `undefined` when the path does not exist.
 */
function readPath( object, path ) {
    let currentValue = object;

    for ( const part of path.split( '.' ) ) {
        if ( currentValue === null || currentValue === undefined ) {
            return undefined;
        }

        currentValue = currentValue[ part ];
    }

    return currentValue;
}
