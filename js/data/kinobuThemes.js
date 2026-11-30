'use strict';

/**
 * Kinobu's eight themes for Seasons, offered in the "Customisation" section of Kinobu's project
 * page, where they recolour only that section. From `files/themes/<id>/theme.toml` in Kinobu's
 * repository: the first dark and the first light palette of each, with `view` as `bg`, `card` as
 * `surface`, `foreground` as `text` and `title`, and `warning` as `secondary`.
 */

/** The theme selected when the section first appears. */
export const defaultKinobuThemeId = 'kinobu';

/**
 * Builds a palette with the seven colours this site's CSS reads.
 *
 * @param {string} bg - Page background.
 * @param {string} surface - Cards and panels.
 * @param {string} text - Body text.
 * @param {string} muted - Secondary text.
 * @param {string} accent - Links, buttons and highlights.
 * @param {string} secondary - Bold text and dates.
 * @param {string} [title] - Headings (the text colour when not given).
 * @returns {object} The palette.
 */
function createPalette( bg, surface, text, muted, accent, secondary, title = text ) {
    return { bg, surface, title, text, muted, accent, secondary };
}

export const kinobuThemes = [
    {
        id: 'kinobu', name: 'Kinobu', origin: 'Everforest',
        dark: createPalette( '#1E2326', '#2E373C', '#E6DECB', '#A8B3A8', '#A7C080', '#DBBC7F' ),
        light: createPalette( '#FAF9F3', '#FFFFFF', '#262D24', '#545E52', '#4E7A1E', '#8A6300' )
    },
    {
        id: 'tokyo-night', name: 'Tokyo Night',
        dark: createPalette( '#16161E', '#24283B', '#C0CAF5', '#A9B1D6', '#7AA2F7', '#E0AF68' ),
        light: createPalette( '#E9E9ED', '#F2F2F5', '#1F3A7A', '#43507F', '#2E7DE9', '#8C6C3E' )
    },
    {
        id: 'catppuccin', name: 'Catppuccin',
        dark: createPalette( '#181825', '#313244', '#CDD6F4', '#A6ADC8', '#CBA6F7', '#F9E2AF' ),
        light: createPalette( '#FFFFFF', '#F7F8FA', '#3A3C52', '#5C5F75', '#8839EF', '#DF8E1D' )
    },
    {
        id: 'nord', name: 'Nord',
        dark: createPalette( '#292E39', '#3B4252', '#ECEFF4', '#ABB4C4', '#88C0D0', '#EBCB8B' ),
        light: createPalette( '#ECEFF4', '#F4F6F9', '#2E3440', '#4C566A', '#5E81AC', '#9A6B12' )
    },
    {
        id: 'gruvbox', name: 'Gruvbox',
        dark: createPalette( '#1D2021', '#3C3836', '#EBDBB2', '#BDAE93', '#FE8019', '#FABD2F' ),
        light: createPalette( '#FBF1C7', '#F9F5D7', '#3C3836', '#665C54', '#AF3A03', '#B57614' )
    },
    {
        id: 'rose-pine', name: 'Rosé Pine',
        dark: createPalette( '#1F1D2E', '#26233A', '#E0DEF4', '#908CAA', '#EBBCBA', '#F6C177' ),
        light: createPalette( '#FFFAF3', '#FFFDF9', '#464169', '#625E7E', '#B4637A', '#B6741F' )
    },
    {
        id: 'windows', name: 'Windows',
        dark: createPalette( '#272727', '#2B2B2B', '#FFFFFF', '#C5C5C5', '#4CC2FF', '#FCE100' ),
        light: createPalette( '#FFFFFF', '#FBFBFB', '#1A1A1A', '#5D5D5D', '#0067C0', '#9D5D00' )
    },
    {
        id: 'macos', name: 'macOS',
        dark: createPalette( '#1E1E1E', '#3A3A3C', '#F5F5F7', '#A1A1A6', '#0A84FF', '#FF9F0A' ),
        light: createPalette( '#FFFFFF', '#FFFFFF', '#1D1D1F', '#616166', '#007AFF', '#B25E00' )
    }
];
