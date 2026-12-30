import { useEffect, useRef, useState } from 'react';
import { useTranslations } from '../../i18n/LanguageContext';
import rows from '../../i18n/home.json';

const STATS = [
  { target: 3, suffix: 'K+', label: 'Total Clients' },
  { target: 315, suffix: '', label: 'Global Clients' },
  { target: 120, suffix: '', label: 'Awards' },
];
const DURATION = 1100;

/* The numbers count up once, the first time they scroll into view. */
export default function ClientStats() {
  const t = useTranslations(rows);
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
          setProgress(1 - (1 - p) ** 3);
          if (p < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.35 },
    );
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="client-stats" ref={ref}>
      {STATS.map(({ target, suffix, label }) => (
        <div key={label}>
          <div className="client-stat-num">{`${Math.round(target * progress)}${suffix}`}</div>
          <div className="client-stat-lbl">{t(label)}</div>
        </div>
      ))}
    </div>
  );
}
