'use client';

import { useEffect } from 'react';

/**
 * Global scroll-reveal driver.
 *
 * Any element with a `data-reveal` attribute fades/slides into place the
 * first time it scrolls into view. Stagger groups by setting an inline
 * `--reveal-delay` CSS variable. The CSS lives in globals.css so markup
 * stays server-rendered; this only toggles the `.is-visible` class.
 */
export const RevealManager = () => {
  useEffect(() => {
    const reduce = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const nodes = () =>
      Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));

    if (reduce) {
      nodes().forEach(el => el.classList.add('is-visible'));
      return;
    }

    const io = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
    );

    const observed = new WeakSet<Element>();
    const observeAll = () => {
      for (const el of nodes()) {
        if (!observed.has(el)) {
          observed.add(el);
          // Already in view on load (e.g. above the fold) — reveal next frame.
          io.observe(el);
        }
      }
    };

    observeAll();

    // Re-scan when client components mount new reveal targets.
    const mo = new MutationObserver(() => observeAll());
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
};
