import { useCallback, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslations } from '../../i18n/LanguageContext';
import rows from '../../i18n/home.json';
import HeroCase from './HeroCase';
import HeroGlobe from './HeroGlobe';
import HeroOffices from './HeroOffices';
import HeroServices from './HeroServices';

/* The hero stays pinned while its track scrolls past, and the globe unrolls into a map of the
   firm's offices. HeroGlobe.jsx turns the scroll position into the movement. */
export default function HomeHero() {
  const t = useTranslations(rows);
  const [playing, setPlaying] = useState(true);
  const [reducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  const [selected, setSelected] = useState(0);
  const [view, setView] = useState('globe');
  const heroRef = useRef(null);
  const slotRef = useRef(null);
  const mapRef = useRef(null);

  const changeView = useCallback((next) => {
    setView(next);
    if (next === 'globe') setSelected(0);
  }, []);

  /* Tabbing to something that is faded out scrolls to the part of the hero that shows it. */
  const revealOnTab = (wanted) => (e) => {
    if (e.key !== 'Tab' || view === wanted) return;
    const hero = heroRef.current;
    const track = hero.parentElement;
    const top = window.scrollY + track.getBoundingClientRect().top;
    const end = track.offsetHeight - window.innerHeight;
    window.scrollTo({ top: wanted === 'map' ? top + end * 0.95 : top });
  };

  return (
    <section className="globe-track">
      <div className="globe-hero" ref={heroRef} data-view={view}>
        <HeroGlobe
          playing={playing}
          reducedMotion={reducedMotion}
          selected={selected}
          onSelect={setSelected}
          onView={changeView}
          heroRef={heroRef}
          slotRef={slotRef}
          mapRef={mapRef}
        />
        <div className="globe-hero-copy" onKeyUp={revealOnTab('globe')}>
          <h1 className="globe-hero-title">{t('Patents, trademarks, copyright and corporate law')}</h1>
          <p className="globe-hero-sub">
            {t('A full-service law firm in Kolkata since 1990, working for clients in India and abroad.')}
          </p>
          <div className="globe-hero-actions">
            <Link to="#expertise" className="globe-hero-btn primary">
              {t('Explore Our Practice')}
            </Link>
            <Link to="/contacts" className="globe-hero-btn">
              {t('Contact Us')}
            </Link>
          </div>
        </div>

        <HeroServices onKeyUp={revealOnTab('globe')} />

        <div className="globe-wrap" ref={slotRef}>
          <HeroCase
            playing={playing && !reducedMotion && view === 'globe'}
            onKeyUp={revealOnTab('globe')}
          />
          {!reducedMotion && (
            <button
              type="button"
              className="globe-toggle"
              aria-label={t(playing ? 'Pause animation' : 'Play animation')}
              onClick={() => setPlaying((p) => !p)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                {playing ? <path d="M9 6v12M15 6v12" /> : <path d="M8 5.5v13l10.5-6.5z" />}
              </svg>
            </button>
          )}
        </div>

        <HeroOffices
          ref={mapRef}
          selected={selected}
          onSelect={setSelected}
          onKeyUp={revealOnTab('map')}
        />
      </div>
    </section>
  );
}
