import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import commonRows from './common.json';

export const LANGUAGES = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'es', label: 'Español', short: 'ES' },
  { code: 'fr', label: 'Français', short: 'FR' },
  { code: 'de', label: 'Deutsch', short: 'DE' },
  { code: 'it', label: 'Italiano', short: 'IT' },
];

const STORAGE_KEY = 'site-lang';
const LanguageContext = createContext(null);

function savedLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return LANGUAGES.some((l) => l.code === saved) ? saved : 'en';
  } catch {
    return 'en';
  }
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(savedLanguage);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* storage can be blocked; the choice then lasts for this visit only */
    }
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang }), [lang]);
  return <LanguageContext value={value}>{children}</LanguageContext>;
}

export const useLanguage = () => useContext(LanguageContext);

const NO_ROWS = [];

/**
 * Returns t(text). `rows` holds the page's own translations, each written as
 * [English, Español, Français, Deutsch, Italiano]; they win over common.json.
 * Text with no translation is returned in English.
 */
export function useTranslations(rows = NO_ROWS) {
  const { lang } = useLanguage();

  const dictionary = useMemo(() => {
    const column = LANGUAGES.findIndex((l) => l.code === lang);
    if (column === 0) return null;
    return new Map([...commonRows, ...rows].map((row) => [row[0], row[column]]));
  }, [lang, rows]);

  return useCallback((text) => dictionary?.get(text) || text, [dictionary]);
}
