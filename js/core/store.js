'use strict';

/**
 * A small observable store: one state object, changed a few keys at a time, and listeners that
 * are told which keys changed. The keys named in `keysToSave` are kept in the browser's
 * `localStorage`; when the browser blocks it (private window, cleared data) the store simply
 * starts from the default values.
 *
 * @param {object} defaultState - The initial state.
 * @param {object} options
 * @param {string} options.storageKey - The `localStorage` key where the state is saved.
 * @param {string[]} options.keysToSave - The keys that are saved.
 * @param {(savedState: object) => object} [options.cleanSavedState] - Drops saved values that are
 *   no longer valid before they are used.
 * @returns {{ getState: Function, setState: Function, subscribe: Function }} The store.
 */
export function createStore( defaultState, { storageKey, keysToSave, cleanSavedState = savedState => savedState } ) {
    const savedState = pickKeys( readFromStorage( storageKey ), keysToSave );
    let state = { ...defaultState, ...cleanSavedState( savedState ) };

    const listeners = new Set();

    /**
     * Returns the current state (do not change it directly: use `setState`).
     *
     * @returns {object} The state.
     */
    function getState() {
        return state;
    }

    /**
     * Changes some keys of the state and tells the listeners, if anything really changed.
     *
     * @param {object} changes - The keys to change, with their new values.
     */
    function setState( changes ) {
        const changedKeys = Object.keys( changes ).filter( key => changes[ key ] !== state[ key ] );

        if ( changedKeys.length === 0 ) {
            return;
        }

        state = { ...state, ...changes };

        const mustSave = changedKeys.some( key => keysToSave.includes( key ) );
        if ( mustSave ) {
            writeToStorage( storageKey, pickKeys( state, keysToSave ) );
        }

        for ( const listener of [ ...listeners ] ) {
            listener( state, changedKeys );
        }
    }

    /**
     * Registers a function that runs after every change.
     *
     * @param {(state: object, changedKeys: string[]) => void} listener - The function.
     * @returns {() => void} A function that removes the listener again.
     */
    function subscribe( listener ) {
        listeners.add( listener );

        return () => listeners.delete( listener );
    }

    return { getState, setState, subscribe };
}

/**
 * Keeps only some keys of an object.
 *
 * @param {object} source - The object.
 * @param {string[]} keys - The keys to keep.
 * @returns {object} A new object with those keys (the ones that exist).
 */
function pickKeys( source, keys ) {
    const pickedEntries = keys
        .filter( key => key in source )
        .map( key => [ key, source[ key ] ] );

    return Object.fromEntries( pickedEntries );
}

/**
 * Reads an object saved in `localStorage`.
 *
 * @param {string} storageKey - The key.
 * @returns {object} The saved object, or an empty one.
 */
function readFromStorage( storageKey ) {
    try {
        const savedObject = JSON.parse( localStorage.getItem( storageKey ) ?? '{}' );

        return savedObject && typeof savedObject === 'object' ? savedObject : {};
    } catch {
        return {};
    }
}

/**
 * Saves an object in `localStorage`.
 *
 * @param {string} storageKey - The key.
 * @param {object} value - The object to save.
 */
function writeToStorage( storageKey, value ) {
    try {
        localStorage.setItem( storageKey, JSON.stringify( value ) );
    } catch {
        // Storage is blocked: the choice lasts until the page is closed.
    }
}
