import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslations } from '../../i18n/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';
import Sidebar from './Sidebar';

export default function Nav({ variant, activePath }) {
  const t = useTranslations();
  const menuButton = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [pastTop, setPastTop] = useState(() => window.scrollY > 40);

  useEffect(() => {
    if (variant !== 'overlay') return undefined;
    const update = () => setPastTop(window.scrollY > 40);
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => window.removeEventListener('scroll', update);
  }, [variant]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key !== 'Escape') return;
      setMenuOpen(false);
      menuButton.current.focus();
    };
    document.body.classList.add('sidebar-lock');
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('sidebar-lock');
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const scrolled = variant === 'solid' || (variant === 'overlay' && pastTop);
  const navClass = ['nav', scrolled && 'scrolled', menuOpen && 'menu-open'].filter(Boolean).join(' ');

  return (
    <>
      <nav className={navClass} aria-label="Primary Navigation">
        <Link className="nav-logo" to="/">
          <img src="/images/bs_logo.png" alt="Biswajit Sarkar" />
        </Link>
        <div className="nav-actions">
          <LanguageSwitcher />
          <button
            type="button"
            ref={menuButton}
            className={menuOpen ? 'nav-ham is-open' : 'nav-ham'}
            aria-label="Menu"
            aria-expanded={menuOpen}
            aria-controls="sidebar"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="nav-ham-text">{t('Menu')}</span>
            <svg className="nav-ham-svg" viewBox="0 0 24 24" aria-hidden="true">
              <line className="ham-top" x1="3" y1="6" x2="21" y2="6" />
              <line className="ham-mid" x1="3" y1="12" x2="21" y2="12" />
              <line className="ham-bot" x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </nav>
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} activePath={activePath} />
    </>
  );
}
