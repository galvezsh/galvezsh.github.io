'use strict';

/**
 * Small toolkit to build the page: the only way the components create HTML.
 *
 * Elements are created with `document.createElement` and every text is added as a text node, so
 * strings coming from the language files or the data files can never inject HTML.
 */

const SVG_NAMESPACE = 'http://www.w3.org/2000/svg';

/**
 * The tiny inline markup allowed in texts: **bold**, *italic*, `code` and [text](address).
 * Bold and italic may contain the other kinds inside.
 */
const INLINE_MARKUP_PATTERN = /\*\*(.+?)\*\*|\*([^*\s][^*]*?)\*|`([^`]+)`|\[([^\]]+)\]\(((?:https?:\/\/|\/|\.\/|#|mailto:)[^)\s]*)\)/g;

/**
 * Creates an HTML element.
 *
 * @param {string} tagName - The element's tag, such as `div` or `p`.
 * @param {object} [attributes] - The attributes. `class` takes a string or a list (empty items are
 *   skipped), `dataset` and `style` take objects, `on<Event>` (for example `onClick`) takes a
 *   function, `true` writes an empty attribute and `null`, `undefined` or `false` leave it out.
 * @param {...*} children - Elements, texts, numbers or lists of them; empty values are skipped.
 * @returns {HTMLElement} The new element.
 */
export function createElement( tagName, attributes, ...children ) {
    const element = document.createElement( tagName );

    return fillElement( element, attributes, children );
}

/**
 * Creates an SVG element (an icon, a logo...). Same arguments as {@link createElement}.
 *
 * @param {string} tagName - The SVG tag, such as `svg`, `path` or `circle`.
 * @param {object} [attributes] - The attributes, as in {@link createElement}.
 * @param {...*} children - The child elements.
 * @returns {SVGElement} The new element.
 */
export function createSvgElement( tagName, attributes, ...children ) {
    const element = document.createElementNS( SVG_NAMESPACE, tagName );

    return fillElement( element, attributes, children );
}

/**
 * Turns a text with the tiny inline markup into elements: `**bold**` becomes `<strong>`,
 * `*italic*` becomes `<em>`, `` `code` `` becomes `<code>` and `[text](address)` becomes a link
 * (links to other sites open in a new tab). Everything else stays plain text, so the markup can
 * never create other elements or attributes.
 *
 * @param {string} text - The text to format.
 * @returns {Array<Node|string>} Elements and plain texts, ready to be passed as children.
 */
export function formatText( text ) {
    const source = String( text );
    const pieces = [];
    let endOfLastMatch = 0;

    for ( const match of source.matchAll( INLINE_MARKUP_PATTERN ) ) {

        // The plain text before this piece of markup
        if ( match.index > endOfLastMatch ) {
            pieces.push( source.slice( endOfLastMatch, match.index ) );
        }

        // The piece of markup itself
        const [ , boldText, italicText, codeText, linkText, linkAddress ] = match;

        if ( boldText !== undefined ) {
            pieces.push( createElement( 'strong', null, formatText( boldText ) ) );
        } else if ( italicText !== undefined ) {
            pieces.push( createElement( 'em', null, formatText( italicText ) ) );
        } else if ( codeText !== undefined ) {
            pieces.push( createElement( 'code', null, codeText ) );
        } else {
            pieces.push( createLink( linkText, linkAddress ) );
        }

        endOfLastMatch = match.index + match[ 0 ].length;
    }

    // The plain text after the last piece of markup
    if ( endOfLastMatch < source.length ) {
        pieces.push( source.slice( endOfLastMatch ) );
    }

    return pieces;
}

/**
 * Creates a link for {@link formatText}; links to other sites open in a new tab.
 *
 * @param {string} text - The link's text (it may have markup too).
 * @param {string} address - Where it goes.
 * @returns {HTMLAnchorElement} The link.
 */
function createLink( text, address ) {
    const isExternal = /^(https?:)?\/\//.test( address );

    return createElement( 'a', {
        href: address,
        target: isExternal ? '_blank' : null,
        rel: isExternal ? 'noopener' : null
    }, formatText( text ) );
}

/**
 * Applies the attributes and appends the children to an element.
 *
 * @param {Element} element - The element to fill.
 * @param {object|null|undefined} attributes - The attributes and event listeners.
 * @param {Array} children - The children.
 * @returns {Element} The same element, filled.
 */
function fillElement( element, attributes, children ) {

    // Attributes and event listeners
    for ( const [ name, value ] of Object.entries( attributes ?? {} ) ) {
        const isEmpty = value === null || value === undefined || value === false;

        if ( isEmpty ) {
            continue;
        }

        if ( name.startsWith( 'on' ) && typeof value === 'function' ) {
            const eventName = name.slice( 2 ).toLowerCase();
            element.addEventListener( eventName, value );
        } else if ( name === 'class' ) {
            const className = Array.isArray( value ) ? value.filter( Boolean ).join( ' ' ) : value;
            element.setAttribute( 'class', className );
        } else if ( name === 'dataset' ) {
            Object.assign( element.dataset, value );
        } else if ( name === 'style' && typeof value === 'object' ) {
            for ( const [ property, propertyValue ] of Object.entries( value ) ) {
                element.style.setProperty( property, propertyValue );
            }
        } else {
            element.setAttribute( name, value === true ? '' : String( value ) );
        }
    }

    // Children: elements are appended as they are, everything else as text
    for ( const child of children.flat( Infinity ) ) {
        const isEmpty = child === null || child === undefined || typeof child === 'boolean';

        if ( isEmpty ) {
            continue;
        }

        element.append( child instanceof Node ? child : String( child ) );
    }

    return element;
}
