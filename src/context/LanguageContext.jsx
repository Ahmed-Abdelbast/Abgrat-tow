import React, { createContext, useState, useContext, useEffect } from 'react';
import { updateEnglish, updateArabic } from '../utils/translations';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const [currentLang, setCurrentLang] = useState('en');

  useEffect(() => {
    const savedLang = localStorage.getItem('siteLang') || 'en';
    setCurrentLang(savedLang);
    applyLanguage(savedLang);
  }, []);

  const applyLanguage = (lang) => {
    if (lang === 'ar') {
      document.documentElement.lang = 'ar';
      document.body.style.direction = 'rtl';
      document.body.style.fontFamily = "'IBM Plex Sans Arabic', 'Inter', sans-serif";
      updateArabic();
    } else {
      document.documentElement.lang = 'en';
      document.body.style.direction = 'ltr';
      document.body.style.fontFamily = "'Inter', -apple-system, BlinkMacSystemFont, sans-serif";
      updateEnglish();
    }
  };

  const toggleLanguage = () => {
    const newLang = currentLang === 'en' ? 'ar' : 'en';
    setCurrentLang(newLang);
    localStorage.setItem('siteLang', newLang);
    applyLanguage(newLang);
  };

  return (
    <LanguageContext.Provider value={{ currentLang, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};