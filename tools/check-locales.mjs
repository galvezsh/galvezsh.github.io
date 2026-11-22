// Checks that every language in js/locales/ has exactly the keys of en.js (and lists of the same
// length). Needs only Node: `node tools/check-locales.mjs`. Exits with 1 when something is off.
'use strict';

import { readdir } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';

const dir = fileURLToPath(new URL('../js/locales/', import.meta.url));

/**
 * Lists the key paths of a locale (`hero.title`, `about.why[2]`...).
 *
 * @param {object} node The locale, or a part of it.
 * @param {string} prefix The path so far.
 * @returns {string[]} The paths.
 */
const paths = (node, prefix = '') => Object.entries(node).flatMap(([key, value]) =>
    value && typeof value === 'object' && !Array.isArray(value)
        ? paths(value, `${prefix}${key}.`)
        : [`${prefix}${key}${Array.isArray(value) ? `[${value.length}]` : ''}`]);

const load = async file => paths((await import(pathToFileURL(dir + file).href)).default);
const reference = new Set(await load('en.js'));
let failed = false;

for (const file of (await readdir(dir)).filter(name => name.endsWith('.js') && name !== 'en.js').sort()) {
    const keys = new Set(await load(file));
    const missing = [...reference].filter(key => !keys.has(key));
    const extra = [...keys].filter(key => !reference.has(key));
    failed ||= missing.length > 0 || extra.length > 0;
    console.log(`${file}: ${missing.length || extra.length ? `missing ${missing.join(', ') || '-'}; extra ${extra.join(', ') || '-'}` : 'ok'}`);
}
process.exit(failed ? 1 : 0);
