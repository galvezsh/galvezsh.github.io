'use strict';

/**
 * Tiny DOM toolkit: the only way components build markup.
 *
 * Elements are created with `document.createElement` and text is always appended as a text node,
 * so strings from the locales or the data files can never inject HTML.
 */

const SVG_NS = 'http://www.w3.org/2000/svg';

/**
 * Creates an HTML element.
 *
 * @param {string} tag The element's tag name.
 * @param {object} [props] Attributes. `class` takes a string or an array (falsy items are skipped),
 *   `dataset` and `style` take objects, `on<Event>` takes a listener, `true` sets an empty attribute
 *   and `null`, `undefined` or `false` leave the attribute out.
 * @param {...*} children Nodes, strings, numbers or (nested) arrays of them; empty values are skipped.
 * @returns {HTMLElement} The new element.
 */
export function h(tag, props, ...children) {
    return build(document.createElement(tag), props, children);
}

/**
 * Creates an SVG element (same arguments as {@link h}).
 *
 * @param {string} tag The SVG tag name (`svg`, `path`, `circle`...).
 * @param {object} [props] Attributes, as in {@link h}.
 * @param {...*} children Child nodes.
 * @returns {SVGElement} The new element.
 */
export function s(tag, props, ...children) {
    return build(document.createElementNS(SVG_NS, tag), props, children);
}

/** Inline markup: **bold**, *italic*, `code` and [text](url). Bold and italic may contain the rest. */
const INLINE = /\*\*(.+?)\*\*|\*([^*\s][^*]*?)\*|`([^`]+)`|\[([^\]]+)\]\(((?:https?:\/\/|\/|\.\/|#|mailto:)[^)\s]*)\)/g;

/**
 * Turns a string with a tiny inline markup into nodes: `**bold**` becomes `<strong>`, `*italic*`
 * `<em>`, `` `code` `` `<code>` and `[text](url)` a link (external ones open in a new tab). Everything
 * else stays plain text, so the markup can never produce other elements or attributes.
 *
 * @param {string} text The text to render.
 * @returns {Array<Node|string>} Nodes and strings, ready to be passed as children.
 */
export function rich(text) {
    const source = String(text);
    const nodes = [];
    let last = 0;

    for (const match of source.matchAll(INLINE)) {
        if (match.index > last) nodes.push(source.slice(last, match.index));
        const [, bold, italic, code, label, url] = match;

        if (bold !== undefined) nodes.push(h('strong', null, rich(bold)));
        else if (italic !== undefined) nodes.push(h('em', null, rich(italic)));
        else if (code !== undefined) nodes.push(h('code', null, code));
        else {
            const external = /^(https?:)?\/\//.test(url);
            nodes.push(h('a', { href: url, target: external ? '_blank' : null, rel: external ? 'noopener' : null }, rich(label)));
        }
        last = match.index + match[0].length;
    }
    if (last < source.length) nodes.push(source.slice(last));
    return nodes;
}

/**
 * Renders a text that may have several paragraphs: a string is one paragraph, a list of strings is
 * one paragraph each, and a list inside the list is a bullet list.
 *
 * @param {string|Array<string|string[]>} value The text.
 * @param {object} [options]
 * @param {string} [options.className] A class for every paragraph.
 * @returns {HTMLElement[]} The `<p>` and `<ul>` elements.
 */
export function paragraphs(value, { className } = {}) {
    const blocks = Array.isArray(value) ? value : [value];
    return blocks.map(block => Array.isArray(block)
        ? h('ul', { class: 'text-list' }, block.map(item => h('li', null, rich(item))))
        : h('p', { class: className }, rich(block)));
}

/**
 * Applies the props and children to an element.
 *
 * @param {Element} element The element to fill.
 * @param {object|null|undefined} props The attributes and listeners.
 * @param {Array} children The children.
 * @returns {Element} The same element.
 */
function build(element, props, children) {
    for (const [key, value] of Object.entries(props ?? {})) {
        if (value === null || value === undefined || value === false) continue;

        if (key.startsWith('on') && typeof value === 'function') {
            element.addEventListener(key.slice(2).toLowerCase(), value);
        } else if (key === 'class') {
            element.setAttribute('class', Array.isArray(value) ? value.filter(Boolean).join(' ') : value);
        } else if (key === 'dataset') {
            Object.assign(element.dataset, value);
        } else if (key === 'style' && typeof value === 'object') {
            for (const [property, propertyValue] of Object.entries(value)) element.style.setProperty(property, propertyValue);
        } else {
            element.setAttribute(key, value === true ? '' : String(value));
        }
    }

    for (const child of children.flat(Infinity)) {
        if (child === null || child === undefined || typeof child === 'boolean') continue;
        element.append(child instanceof Node ? child : String(child));
    }
    return element;
}
