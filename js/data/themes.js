'use strict';

/**
 * The website's palettes. Each theme has one dark and one light palette with the same seven
 * colours, written as CSS variables by `js/core/theme.js`:
 *
 * - `bg` page background, `surface` cards and panels
 * - `title` headings, `text` body text, `muted` secondary text
 * - `accent` links, buttons, the logo's ring; `secondary` highlights (bold text, dates)
 *
 * `void` is DigitalVoid's palette. More themes can be added here and offered with a picker.
 */
export const defaultThemeId = 'void';

/**
 * @param {string} bg @param {string} surface @param {string} text @param {string} muted
 * @param {string} accent @param {string} secondary @param {string} [title]
 * @returns {object} A palette.
 */
const palette = (bg, surface, text, muted, accent, secondary, title = text) =>
    ({ bg, surface, title, text, muted, accent, secondary });

export const themes = [
    {
        id: 'void', name: 'Void',
        dark: palette('#0A0A0A', '#16161D', '#E0E0E0', '#9A9AA6', '#7878C8', '#D5D5A0', '#FFFFFF'),
        light: palette('#F9F9F9', '#FFFFFF', '#1F1F1F', '#666670', '#6E61F0', '#8A7630', '#000000')
    }
];
