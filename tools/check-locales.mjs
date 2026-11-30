// Checks that every language in js/locales/<code>/ has exactly the keys of Spanish (es/), the
// reference: main.js and each articles/<id>.js (lists must have the same length). Needs only
// Node: `node tools/check-locales.mjs`. Exits with 1 when something is off.
'use strict';

import { readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

const dir = fileURLToPath(new URL('../js/locales/', import.meta.url));
const REFERENCE = 'es';

/**
 * Lists the key paths of a locale (`home.hero.title`, `content.c2[3]`...).
 *
 * @param {object} node The locale, or a part of it.
 * @param {string} prefix The path so far.
 * @returns {string[]} The paths.
 */
const paths = (node, prefix = '') => Object.entries(node).flatMap(([key, value]) =>
    value && typeof value === 'object' && !Array.isArray(value)
        ? paths(value, `${prefix}${key}.`)
        : [`${prefix}${key}${Array.isArray(value) ? `[${value.length}]` : ''}`]);

/** @param {string} file A path under js/locales/. @returns {Promise<string[]>} Its keys. */
const load = async file => paths((await import(pathToFileURL(dir + file).href)).default);

const files = ['main.js', ...(await readdir(`${dir}${REFERENCE}/articles`)).map(name => `articles/${name}`)];
const languages = (await readdir(dir, { withFileTypes: true })).filter(entry => entry.isDirectory() && entry.name !== REFERENCE).map(entry => entry.name);
let failed = false;

for (const code of languages.sort()) {
    for (const file of files) {
        if (!existsSync(`${dir}${code}/${file}`)) {
            console.log(`${code}/${file}: missing file`);
            failed = true;
            continue;
        }
        const reference = new Set(await load(`${REFERENCE}/${file}`));
        const keys = new Set(await load(`${code}/${file}`));
        const missing = [...reference].filter(key => !keys.has(key));
        const extra = [...keys].filter(key => !reference.has(key));
        failed ||= missing.length > 0 || extra.length > 0;
        console.log(`${code}/${file}: ${missing.length || extra.length ? `missing ${missing.join(', ') || '-'}; extra ${extra.join(', ') || '-'}` : 'ok'}`);
    }
}
if (languages.length === 0) console.log(`Only ${REFERENCE} for now: nothing to compare.`);
process.exit(failed ? 1 : 0);
