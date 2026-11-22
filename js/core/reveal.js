'use strict';

/**
 * Fades in the elements marked with `.reveal` as they scroll into view. Without
 * IntersectionObserver, or with reduced motion, they are shown at once.
 *
 * @param {HTMLElement} root Where to look for `.reveal` elements.
 * @returns {() => void} Stops observing.
 */
export function observeReveals(root) {
    const elements = root.querySelectorAll('.reveal');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced || !('IntersectionObserver' in window)) {
        elements.forEach(element => element.classList.add('is-visible'));
        return () => {};
    }

    const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        }
    }, { rootMargin: '0px 0px -8% 0px' });

    elements.forEach(element => observer.observe(element));
    return () => observer.disconnect();
}
