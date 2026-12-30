import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { heroCases } from '../../data/heroCases';
import { useTranslations } from '../../i18n/LanguageContext';
import rows from '../../i18n/home.json';
import { ChevronRight } from '../common/Icons';

const SECONDS_EACH = 7;

/* One landmark case at a time. It waits while the visitor is pointing at it or using it. */
export default function HeroCase({ playing, onKeyUp }) {
  const t = useTranslations(rows);
  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState(false);
  const item = heroCases[index];

  useEffect(() => {
    if (!playing || held) return undefined;
    const timer = setTimeout(
      () => setIndex((i) => (i + 1) % heroCases.length),
      SECONDS_EACH * 1000,
    );
    return () => clearTimeout(timer);
  }, [playing, held, index]);

  return (
    <aside
      className="hero-case"
      aria-label={t('Landmark Cases')}
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
      onKeyUp={onKeyUp}
    >
      <Link to={item.to} className="hero-case-link">
        <span className="hero-case-photo">
          <img
            key={item.image}
            className={item.wholeImage ? 'is-whole' : undefined}
            src={item.image}
            alt=""
          />
        </span>
        <span className="hero-case-text">
          <strong>{t(item.title)}</strong>
          <span>{t('Read the case')}</span>
        </span>
      </Link>
      <button
        type="button"
        className="hero-case-next"
        aria-label={t('Next case')}
        onClick={() => setIndex((i) => (i + 1) % heroCases.length)}
      >
        <ChevronRight />
      </button>
    </aside>
  );
}
