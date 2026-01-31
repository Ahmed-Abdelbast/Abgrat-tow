import React, { useState, useEffect } from 'react';
import AboutHeader from '../components/AboutHeader';
import AboutContent from '../components/AboutContent';
import AboutFooter from '../components/AboutFooter';
import '../styles/about.css';
import Footer from '../components/Footer';

const AboutPage = () => {
  const [currentLang, setCurrentLang] = useState('en');

  useEffect(() => {
    // تحميل اللغة المحفوظة
    const savedLang = localStorage.getItem('siteLang') || 'en';
    setCurrentLang(savedLang);
    applyLanguage(savedLang);
  }, []);

  const applyLanguage = (lang) => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    
    // تحديث اتجاه الهيدر
    const header = document.querySelector('.about-header');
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
    <div className="about-page">
      <button 
        className="lang-switch" 
        onClick={toggleLanguage}
        aria-label={currentLang === 'ar' ? 'تبديل اللغة' : 'Switch language'}
      >
        🌐 {currentLang === 'ar' ? 'AR / EN' : 'EN / AR'}
      </button>
      
      <AboutHeader currentLang={currentLang} />
      <AboutContent currentLang={currentLang} />
     <Footer currentLang={currentLang} />
    </div>
  );
};

export default AboutPage;