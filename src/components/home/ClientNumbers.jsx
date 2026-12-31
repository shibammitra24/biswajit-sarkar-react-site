import { useEffect, useRef, useState } from 'react';
import { useLanguage, useTranslations } from '../../i18n/LanguageContext';
import rows from '../../i18n/home.json';

const NUMBERS = [
  { value: 3000, suffix: '+', label: 'Clients served' },
  { value: 315, suffix: '', label: 'Clients based outside India' },
  { value: 120, suffix: '', label: 'Awards' },
];
const DURATION = 1400;

/* The numbers count up once, the first time they scroll into view. */
export default function ClientNumbers() {
  const t = useTranslations(rows);
  const { lang } = useLanguage();
  const ref = useRef(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let frame;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const step = (now) => {
          const p = Math.min(Math.max(now - start, 0) / DURATION, 1);
          setProgress(1 - (1 - p) ** 4);
          if (p < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.25 },
    );
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <ul className="client-numbers" ref={ref}>
      {NUMBERS.map(({ value, suffix, label }) => (
        <li key={label}>
          <strong>
            {Math.round(value * progress).toLocaleString(lang, { useGrouping: 'always' })}
            {suffix}
          </strong>
          <span>{t(label)}</span>
        </li>
      ))}
    </ul>
  );
}
