// Language Context for multilingual support
import React, { createContext, useContext, useState, useEffect } from 'react';
import { getTranslation, Translations } from '@/i18n/translations';

interface LanguageContextType {
  language: string;
  setLanguage: (lang: string) => void;
  t: (key: keyof Translations) => string;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

interface LanguageProviderProps {
  children: React.ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguage] = useState<string>(() => {
    // Get language from localStorage or default to 'en'
    const saved = localStorage.getItem('mgnrega-language');
    console.log('LanguageContext: Loading language from localStorage:', saved);
    return saved || 'en';
  });

  const [isRTL, setIsRTL] = useState(false);

  // Update RTL based on language
  useEffect(() => {
    setIsRTL(language === 'ar' || language === 'ur'); // Add RTL languages as needed
  }, [language]);

  // Save language preference
  useEffect(() => {
    console.log('LanguageContext: Saving language to localStorage:', language);
    localStorage.setItem('mgnrega-language', language);
  }, [language]);

  const t = (key: keyof Translations): string => {
    return getTranslation(key, language);
  };

  const value: LanguageContextType = {
    language,
    setLanguage,
    t,
    isRTL
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export default LanguageContext;
