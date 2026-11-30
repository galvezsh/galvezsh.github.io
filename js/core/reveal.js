'use strict';

/**
 * Fades in the elements marked with the `.reveal` class as they scroll into view (CSS adds the
 * animation when `.is-visible` is set). Without IntersectionObserver, or when the visitor prefers
 * reduced motion, they are all shown at once.
 *
 * @param {HTMLElement} rootElement - Where to look for `.reveal` elements.
 * @returns {() => void} A function that stops watching.
 */
export function revealOnScroll( rootElement ) {
    const elements = rootElement.querySelectorAll( '.reveal' );
    const prefersReducedMotion = window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;

    // No animation: show everything now
    if ( prefersReducedMotion || !( 'IntersectionObserver' in window ) ) {
        elements.forEach( element => element.classList.add( 'is-visible' ) );

        return () => {};
    }

    // Show each element the first time it enters the screen
    const observer = new IntersectionObserver( entries => {
        for ( const entry of entries ) {
            if ( !entry.isIntersecting ) {
                continue;
            }

            entry.target.classList.add( 'is-visible' );
            observer.unobserve( entry.target );
        }
    }, { rootMargin: '0px 0px -8% 0px' } );

    elements.forEach( element => observer.observe( element ) );

    return () => observer.disconnect();
}
