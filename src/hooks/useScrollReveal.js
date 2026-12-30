import { useLayoutEffect } from 'react';

const REVEAL_SELECTOR = [
  '.service-tab-panel .stage-track > li',
  '.service-tab-panel .track-card',
  '.service-tab-panel .service-list > li',
  '.service-tab-panel .fact-rail-item',
  '.press-section .press-card',
  '.ref-section .ref-card',
  '.sec-section .sec-item',
  '.interns-section .intern-card',
  '.voices-section .voice-card',
  '.link-band > a',
  '.co-reveal',
].join(',');

/* Fades cards in as they scroll into view. State is kept in data attributes, which
   React leaves alone when a component re-renders with a new className. */
export default function useScrollReveal() {
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const items = document.querySelectorAll(REVEAL_SELECTOR);
    if (!items.length) return undefined;

    document.body.classList.add('sp-anim');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.dataset.visible = '';
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' },
    );
    items.forEach((el) => {
      el.dataset.reveal = '';
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
      document.body.classList.remove('sp-anim');
    };
  }, []);
}
