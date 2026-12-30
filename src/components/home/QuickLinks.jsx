import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { serviceLinks } from '../../data/navigation';
import { useTranslations } from '../../i18n/LanguageContext';
import rows from '../../i18n/home.json';

function ServicesDropdown() {
  const t = useTranslations(rows);
  const ref = useRef(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const closeIfOutside = (e) => !ref.current.contains(e.target) && setOpen(false);
    document.addEventListener('click', closeIfOutside);
    return () => document.removeEventListener('click', closeIfOutside);
  }, [open]);

  return (
    <div
      ref={ref}
      className={open ? 'ql-item ql-dropdown open' : 'ql-item ql-dropdown'}
      onClick={() => setOpen((o) => !o)}
    >
      <div className="ql-icon">
        <svg viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 3a4.5 9 0 010 18A4.5 9 0 0112 3z" />
          <line x1="3" y1="12" x2="21" y2="12" />
        </svg>
      </div>
      <div>{t('Services')}</div>
      <svg className="ql-caret" viewBox="0 0 24 24">
        <polyline points="6 9 12 15 18 9" />
      </svg>
      <div className="ql-dropdown-menu" onClick={(e) => e.stopPropagation()}>
        {serviceLinks.map(({ to, label }) => (
          <Link key={to} to={to}>
            {t(label)}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function QuickLinks() {
  const t = useTranslations(rows);
  return (
    <div className="ql-bar">
      <div className="ql-lbl">{t('Quick Links')}</div>
      <div className="ql-grid">
        <Link to="/about" className="ql-item">
          <div className="ql-icon">
            <svg viewBox="0 0 24 24">
              <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
          </div>
          <div>{t('About Us')}</div>
        </Link>
        <Link to="/team" className="ql-item">
          <div className="ql-icon">
            <svg viewBox="0 0 24 24">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
            </svg>
          </div>
          <div>{t('Team')}</div>
        </Link>
        <ServicesDropdown />
        <Link to="/contacts" className="ql-item">
          <div className="ql-icon">
            <svg viewBox="0 0 24 24">
              <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
              <polyline points="16 7 22 7 22 13" />
            </svg>
          </div>
          <div>{t('Contact')}</div>
        </Link>
      </div>
    </div>
  );
}
