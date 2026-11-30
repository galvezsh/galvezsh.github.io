'use strict';

import { createSvgElement } from '../core/dom.js';

/**
 * Creates Digital Void's logo: a void seen from above. An open outer ring (the edge), a dashed
 * ring that turns (what falls in) and an accent ring around an empty centre (the void itself).
 * The colours come from CSS (`.logo__edge`, `.logo__orbit`, `.logo__horizon`, `.logo__core`).
 *
 * @param {object} [options]
 * @param {boolean} [options.spin] - Turns the middle ring slowly.
 * @param {string} [options.className] - Extra classes.
 * @param {string} [options.label] - Accessible name; without it the logo is decorative.
 * @returns {SVGElement} The logo.
 */
export default function createLogo( { spin = false, className = '', label } = {} ) {
    const edge = createSvgElement( 'circle', {
        class: 'logo__edge', cx: 32, cy: 32, r: 28,
        'stroke-width': 4.5, 'stroke-dasharray': '150 26', transform: 'rotate(-58 32 32)'
    } );

    const orbit = createSvgElement( 'circle', {
        class: 'logo__orbit', cx: 32, cy: 32, r: 19.5,
        'stroke-width': 2.6, 'stroke-dasharray': '22 9'
    } );
    const spinningGroup = createSvgElement( 'g', { class: 'logo__spin' }, orbit );

    const horizon = createSvgElement( 'circle', { class: 'logo__horizon', cx: 32, cy: 32, r: 11, 'stroke-width': 4.5 } );
    const core = createSvgElement( 'circle', { class: 'logo__core', cx: 32, cy: 32, r: 6.5 } );

    return createSvgElement( 'svg', {
        class: [ 'logo', spin && 'logo--spin', className ],
        viewBox: '0 0 64 64',
        role: label ? 'img' : null,
        'aria-label': label ?? null,
        'aria-hidden': label ? null : 'true',
        focusable: 'false'
    }, edge, spinningGroup, horizon, core );
}
