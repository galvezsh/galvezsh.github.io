'use strict';

/**
 * A minimal observable store: one state object, shallow updates, listeners told which keys changed.
 * The keys named in `persist` are kept in `localStorage`; when the browser blocks it (private
 * window, cleared site data) the store simply starts from the defaults.
 *
 * @param {object} defaults The initial state.
 * @param {object} options
 * @param {string} options.storageKey The `localStorage` key.
 * @param {string[]} options.persist The keys to save.
 * @param {(saved: object) => object} [options.validate] Cleans what was saved before it is used.
 * @returns {{get: () => object, set: (patch: object) => void, subscribe: (listener: Function) => Function}}
 */
export function createStore(defaults, { storageKey, persist, validate = saved => saved }) {
    let state = { ...defaults, ...validate(pick(readStorage(storageKey), persist)) };
    const listeners = new Set();

    return {
        /** @returns {object} The current state (do not mutate it). */
        get: () => state,

        /**
         * Merges a patch into the state and notifies the listeners when something changed.
         *
         * @param {object} patch The keys to change.
         */
        set(patch) {
            const changed = Object.keys(patch).filter(key => patch[key] !== state[key]);
            if (changed.length === 0) return;

            state = { ...state, ...patch };
            if (changed.some(key => persist.includes(key))) writeStorage(storageKey, pick(state, persist));
            for (const listener of [...listeners]) listener(state, changed);
        },

        /** Forgets everything saved: the next visit starts as a first one. */
        clear() {
            try {
                localStorage.removeItem(storageKey);
            } catch {
                // Storage blocked: nothing was saved.
            }
        },

        /**
         * Registers a listener.
         *
         * @param {(state: object, changed: string[]) => void} listener Called after every change.
         * @returns {() => void} A function that removes the listener.
         */
        subscribe(listener) {
            listeners.add(listener);
            return () => listeners.delete(listener);
        }
    };
}

/**
 * Keeps only some keys of an object.
 *
 * @param {object} source The object.
 * @param {string[]} keys The keys to keep.
 * @returns {object} A new object with those keys (when present).
 */
function pick(source, keys) {
    return Object.fromEntries(keys.filter(key => key in source).map(key => [key, source[key]]));
}

/**
 * @param {string} key The storage key.
 * @returns {object} The saved object, or an empty one.
 */
function readStorage(key) {
    try {
        const saved = JSON.parse(localStorage.getItem(key) ?? '{}');
        return saved && typeof saved === 'object' ? saved : {};
    } catch {
        return {};
    }
}

/**
 * @param {string} key The storage key.
 * @param {object} value The object to save.
 */
function writeStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch {
        // Storage blocked: the choice lasts until the page is closed.
    }
}
