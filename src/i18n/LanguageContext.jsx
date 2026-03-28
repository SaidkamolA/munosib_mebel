import { createContext, useContext, useMemo, useState, useCallback } from 'react';
import { translations } from './translations';

const LanguageContext = createContext(null);

const LANG_STORAGE_KEY = 'munosib-mebel-lang';

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    if (typeof window === 'undefined') return 'uz';
    try {
      const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (stored === 'uz' || stored === 'ru' || stored === 'en') return stored;
    } catch {
      /* ignore */
    }
    return 'uz';
  });

  const setLang = useCallback((next) => {
    setLangState(next);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
    if (typeof document !== 'undefined') {
      document.documentElement.lang = next === 'uz' ? 'uz' : next === 'ru' ? 'ru' : 'en';
    }
  }, []);

  const t = translations[lang] ?? translations.uz;

  const value = useMemo(
    () => ({
      lang,
      setLang,
      t,
    }),
    [lang, setLang, t],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
