import { useEffect, useState } from 'react';
import { useTranslations } from '../../i18n/LanguageContext';
import rows from '../../i18n/career.json';

const PHRASES = ['We Train', 'We Inspire', 'We Motivate', 'We Hire'];

export default function HeroRotator() {
  const t = useTranslations(rows);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = setInterval(() => setActive((i) => (i + 1) % PHRASES.length), 3000);
    return () => clearInterval(id);
  }, []);

  return (
    <h1 className="hero-title-rotator" aria-live="off">
      {PHRASES.map((phrase, i) => (
        <span key={phrase} className={i === active ? 'hero-phrase active' : 'hero-phrase'}>
          {t(phrase)}
        </span>
      ))}
    </h1>
  );
}
