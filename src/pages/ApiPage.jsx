import React, { useState, useEffect } from 'react';
import ApiContent from '../components/ApiContent';
import Footer from '../components/Footer';
import '../styles/api.css';

const ApiPage = () => {
  const [currentLang, setCurrentLang] = useState('en');

  useEffect(() => {
    const savedLang = localStorage.getItem('siteLang') || 'en';
    setCurrentLang(savedLang);
    applyLanguage(savedLang);
  }, []);

  const applyLanguage = (lang) => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    
    const header = document.querySelector('.api-header');
    if (header) {
      header.style.flexDirection = lang === 'ar' ? 'row-reverse' : 'row';
    }
  };

  const toggleLanguage = () => {
    const newLang = currentLang === 'ar' ? 'en' : 'ar';
    setCurrentLang(newLang);
    localStorage.setItem('siteLang', newLang);
    applyLanguage(newLang);
  };

  return (
    <div className="api-page">
      <button 
        className="lang-switch" 
        onClick={toggleLanguage}
        aria-label={currentLang === 'ar' ? 'تبديل اللغة' : 'Switch language'}
      >
        🌐 {currentLang === 'ar' ? 'AR / EN' : 'EN / AR'}
      </button>
      
      <header className="api-header">
        <a href="/" className="logo">
          Abgrat
        </a>
      </header>
      
      <ApiContent currentLang={currentLang} />
      <Footer currentLang={currentLang} />
    </div>
  );
};

export default ApiPage;