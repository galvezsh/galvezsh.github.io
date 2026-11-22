'use strict';

/**
 * The available languages, in the order the language window shows them. `name` is the language's
 * own name and `intl` its BCP 47 tag for `Intl` formatters. Each one has `js/locales/<code>.js`,
 * loaded only when it is used. Adding a language is that file and a line here.
 */
export const languages = {
    es: { name: 'Español', intl: 'es-ES' },
    en: { name: 'English', intl: 'en-GB' }
};

/** The language for visitors whose browser asks for none of the above, and for missing texts. */
export const fallbackLocale = 'en';

/** Loaded locales, by code (each file is fetched once). */
const cache = new Map();

/**
 * Picks the visitor's language from the browser's preferences.
 *
 * @returns {string} A key of {@link languages}.
 */
export function detectLocale() {
    for (const tag of navigator.languages ?? [navigator.language]) {
        const code = String(tag).slice(0, 2).toLowerCase();
        if (code in languages) return code;
    }
    return fallbackLocale;
}

/**
 * Loads a language's texts.
 *
 * @param {string} code A key of {@link languages}.
 * @returns {Promise<object>} The texts.
 */
function loadLocale(code) {
    if (!cache.has(code)) cache.set(code, import(`../locales/${code}.js`).then(module => module.default));
    return cache.get(code);
}

/**
 * Creates the translation function for a language.
 *
 * `t('home.hello')` returns the text at that path; `t('about.version', { version: '3.0.0' })`
 * replaces `{version}`. Missing texts fall back to {@link fallbackLocale}, then to the key itself
 * (with a warning in the console). Lists and objects are returned as they are.
 *
 * @param {string} requested A key of {@link languages}.
 * @returns {Promise<Function & {code: string, intl: string, has: Function}>} The translator;
 *   `code` is the language, `intl` its tag and `has(key)` tells whether a text exists.
 */
export async function createTranslator(requested) {
    const code = requested in languages ? requested : fallbackLocale;
    const [texts, fallback] = await Promise.all([loadLocale(code), loadLocale(fallbackLocale)]);

    const t = (key, params) => {
        const value = lookup(texts, key) ?? lookup(fallback, key);
        if (value === undefined) {
            console.warn(`[i18n] Missing text: ${key}`);
            return key;
        }
        if (typeof value !== 'string' || !params) return value;
        return value.replace(/\{(\w+)\}/g, (match, name) => (name in params ? String(params[name]) : match));
    };

    t.code = code;
    t.intl = languages[code].intl;
    t.has = key => lookup(texts, key) !== undefined || lookup(fallback, key) !== undefined;
    return t;
}

/**
 * Reads a dotted path in an object.
 *
 * @param {object} object The object.
 * @param {string} path A path such as `home.experience.title`.
 * @returns {*} The value, or `undefined`.
 */
function lookup(object, path) {
    return path.split('.').reduce((node, part) => (node == null ? undefined : node[part]), object);
}
