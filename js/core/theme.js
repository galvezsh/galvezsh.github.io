'use strict';

/** The modes a visitor can choose; `system` follows the browser. */
export const modes = ['system', 'dark', 'light'];

const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

/**
 * Turns a mode into the scheme actually shown.
 *
 * @param {string} mode One of {@link modes}.
 * @returns {'dark'|'light'} The scheme.
 */
export function resolveScheme(mode) {
    if (mode === 'dark' || mode === 'light') return mode;
    return darkQuery.matches ? 'dark' : 'light';
}

/**
 * Shows a mode: `<html data-scheme="dark|light">` switches every colour of `css/tokens.css`.
 *
 * @param {string} mode One of {@link modes}.
 * @returns {'dark'|'light'} The scheme applied.
 */
export function applyMode(mode) {
    const scheme = resolveScheme(mode);
    const root = document.documentElement;

    root.dataset.scheme = scheme;
    root.style.colorScheme = scheme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', scheme === 'dark' ? '#0a0a0a' : '#f9f9f9');
    return scheme;
}

/**
 * Calls a function whenever the system switches between dark and light.
 *
 * @param {() => void} listener The function.
 */
export function onSystemSchemeChange(listener) {
    darkQuery.addEventListener('change', listener);
}
