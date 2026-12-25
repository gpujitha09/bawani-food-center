import { createContext, use, useEffect, useMemo, useState } from 'react';
import { defaultLanguage, translations } from '../i18n/index.js';

const STORAGE_KEY = 'bawani-language';
const LanguageContext = createContext(null);

function loadLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return Object.hasOwn(translations, saved) ? saved : defaultLanguage;
  } catch {
    return defaultLanguage; // storage blocked
  }
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(loadLanguage);
  const t = translations[language];

  useEffect(() => {
    document.documentElement.lang = language === 'en' ? 'en-IN' : language;
    document.title = t.meta.title;
    document.querySelector('meta[name="description"]').content = t.meta.description;
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // The choice still applies for this visit.
    }
  }, [language, t]);

  const value = useMemo(() => ({
    language,
    setLanguage,
    // Text for the current language, e.g. t.hero.title
    t,
    // Picks from bilingual data such as { en: 'Noodles', te: '...' }
    pick: (text) => text[language],
  }), [language, t]);

  return <LanguageContext value={value}>{children}</LanguageContext>;
}

export function useLanguage() {
  const context = use(LanguageContext);
  if (!context) throw new Error('useLanguage must be used inside LanguageProvider');
  return context;
}
