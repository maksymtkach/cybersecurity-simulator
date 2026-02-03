import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { translations, type Language, type Translations } from './translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

function getLanguageFromUrl(): Language | null {
  const params = new URLSearchParams(window.location.search);
  const lang = params.get('lang');
  if (lang && ['en', 'uk', 'ru'].includes(lang)) {
    return lang as Language;
  }
  return null;
}

function getInitialLanguage(): Language {
  // First priority: URL parameter
  const urlLang = getLanguageFromUrl();
  if (urlLang) return urlLang;

  // Second priority: localStorage
  const saved = localStorage.getItem('language') as Language;
  if (saved && ['en', 'uk', 'ru'].includes(saved)) {
    return saved;
  }

  // Third priority: browser language
  const browserLang = navigator.language.slice(0, 2);
  if (browserLang === 'uk') return 'uk';
  if (browserLang === 'ru') return 'ru';

  return 'en';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);

  // Listen for URL changes (e.g., back/forward navigation)
  useEffect(() => {
    const handlePopState = () => {
      const urlLang = getLanguageFromUrl();
      if (urlLang) {
        setLanguage(urlLang);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
  };

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
