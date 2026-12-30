import { useEffect, useRef } from 'react';

export default function SiteGrid({ hideOverHero = false }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!hideOverHero) return undefined;
    const grid = ref.current;
    const hero = document.querySelector('.hero');
    if (!hero) return undefined;

    function update() {
      const rect = hero.getBoundingClientRect();
      const top = Math.max(0, rect.top);
      const bottom = Math.min(window.innerHeight, rect.bottom);
      grid.style.clipPath =
        bottom > top
          ? `polygon(0 0,100% 0,100% ${top}px,0 ${top}px,0 ${bottom}px,100% ${bottom}px,100% 100%,0 100%)`
          : 'none';
    }
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [hideOverHero]);

  return (
    <div className="site-grid" ref={ref} aria-hidden="true">
      <span />
      <span />
      <span />
      <span />
      <span />
    </div>
  );
}
