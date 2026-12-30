import { Link } from 'react-router-dom';
import { serviceLinks } from '../../data/navigation';
import { useTranslations } from '../../i18n/LanguageContext';
import rows from '../../i18n/home.json';

/* The main practice areas. The rest are in the section that "Explore Our Practice" opens. */
const ICONS = {
  '/services/patent': (
    <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.8 10.6c.6.5.8 1 .8 1.7h6c0-.7.2-1.2.8-1.7A6 6 0 0 0 12 3z" />
  ),
  '/services/trademark': (
    <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM9.5 16V8h3a2.3 2.3 0 0 1 0 4.6h-3M12.5 12.6 15 16" />
  ),
  '/services/copyright': (
    <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM14.8 14.5a3.7 3.7 0 1 1 0-5" />
  ),
  '/services/industrial-design': (
    <path d="M4 20l1-4.5L16.5 4 20 7.5 8.5 19 4 20zM14 6.5 17.5 10" />
  ),
  '/services/gi': (
    <path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21zM12 7a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z" />
  ),
  '/services/corporate-law': (
    <path d="M4 8h16v11H4zM9 8V5h6v3M4 13h16" />
  ),
};

export default function HeroServices({ onKeyUp }) {
  const t = useTranslations(rows);
  return (
    <nav className="hero-services" aria-label={t('Our Services')} onKeyUp={onKeyUp}>
      <ul>
        {serviceLinks
          .filter(({ to }) => ICONS[to])
          .map(({ to, label }) => (
            <li key={to}>
              <Link to={to}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {ICONS[to]}
                </svg>
                {t(label)}
              </Link>
            </li>
          ))}
      </ul>
    </nav>
  );
}
