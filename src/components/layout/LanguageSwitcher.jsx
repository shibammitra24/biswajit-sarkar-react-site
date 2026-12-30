import { useEffect, useRef, useState } from 'react';
import { LANGUAGES, useLanguage, useTranslations } from '../../i18n/LanguageContext';

export default function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();
  const t = useTranslations();
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  const button = useRef(null);
  const current = LANGUAGES.find((l) => l.code === lang);

  /* Only presses outside the switcher close it. Listening for every click on the page would also catch
     the click that opened the list, and close it again at once. */
  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (e) => {
      if (!box.current.contains(e.target)) setOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      button.current.focus();
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  function choose(code) {
    setLang(code);
    setOpen(false);
    button.current.focus({ preventScroll: true });
  }

  /* Closes the list when the Tab key moves past it. */
  function onBlur(e) {
    if (e.relatedTarget && !box.current.contains(e.relatedTarget)) setOpen(false);
  }

  return (
    <div className="lang-switch" ref={box} onBlur={onBlur}>
      <button
        className="lang-btn"
        type="button"
        ref={button}
        aria-label={`${t('Change language')} (${current.label})`}
        aria-expanded={open}
        aria-controls="lang-list"
        onClick={() => setOpen((o) => !o)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 3a4.5 9 0 010 18A4.5 9 0 0112 3z" />
          <line x1="3" y1="12" x2="21" y2="12" />
        </svg>
        <span className="lang-cur">{current.short}</span>
        <svg className="lang-arrow" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      <ul className={open ? 'lang-list is-open' : 'lang-list'} id="lang-list">
        {LANGUAGES.map(({ code, label }) => (
          <li key={code}>
            <button
              type="button"
              lang={code}
              aria-current={code === lang ? 'true' : undefined}
              onClick={() => choose(code)}
            >
              {label}
              {code === lang && (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              )}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
