'use strict';

import { createSvgElement } from '../core/dom.js';

/**
 * The inner rings of Kinobu's logo (from `assets/logo.svg` in Kinobu's repository): radius,
 * dash pattern and rotation of each one.
 */
const INNER_RINGS = [
    { radius: 204, dashPattern: '1241.77 40', rotation: 98.12 },
    { radius: 152, dashPattern: '915.04 40', rotation: 237.54 },
    { radius: 100, dashPattern: '588.32 40', rotation: 378.96 }
];

/**
 * Creates Kinobu's logo, used in its project cover: a tree trunk seen from above. The thick
 * outer ring is the base, the inner rings are what Kinobu adds and the centre takes the accent
 * colour. The colours come from CSS (`.kinobu-logo__base`, `.kinobu-logo__ring`,
 * `.kinobu-logo__core`).
 *
 * @param {object} [options]
 * @param {boolean} [options.spin] - Turns the inner rings slowly.
 * @param {string} [options.className] - Extra classes.
 * @param {string} [options.label] - Accessible name; without it the logo is decorative.
 * @returns {SVGElement} The logo.
 */
export default function createKinobuLogo( { spin = false, className = '', label } = {} ) {
    const baseRing = createSvgElement( 'circle', {
        class: 'kinobu-logo__base', cx: 400, cy: 400, r: 282,
        'stroke-width': 60, 'stroke-dasharray': '1725.86 46', transform: 'rotate(-40.33 400 400)'
    } );

    const innerRings = INNER_RINGS.map( ( ring, ringIndex ) => {
        const circle = createSvgElement( 'circle', {
            class: 'kinobu-logo__ring', cx: 400, cy: 400, r: ring.radius,
            'stroke-width': 26, 'stroke-dasharray': ring.dashPattern, transform: `rotate(${ ring.rotation } 400 400)`
        } );

        return createSvgElement( 'g', { class: `kinobu-logo__spin kinobu-logo__spin--${ ringIndex + 1 }` }, circle );
    } );

    const core = createSvgElement( 'circle', { class: 'kinobu-logo__core', cx: 400, cy: 400, r: 46 } );

    return createSvgElement( 'svg', {
        class: [ 'kinobu-logo', spin && 'kinobu-logo--spin', className ],
        viewBox: '0 0 800 800',
        role: label ? 'img' : null,
        'aria-label': label ?? null,
        'aria-hidden': label ? null : 'true',
        focusable: 'false'
    }, baseRing, innerRings, core );
}
