import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import GdprContent from '../components/GdprContent';
import '../styles/gdpr.css';
import { Link } from 'react-router-dom';

const GdprPage = () => {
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
    const header = document.querySelector('.careers-header');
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
    <div className="gdpr-app" lang={currentLang} dir={currentLang === 'ar' ? 'rtl' : 'ltr'}>
     <button 
        className="lang-switch" 
        onClick={toggleLanguage}
        aria-label={currentLang === 'ar' ? 'تبديل اللغة' : 'Switch language'}
      >
        🌐 {currentLang === 'ar' ? 'AR / EN' : 'EN / AR'}
      </button>
      
      <header className="careers-header">
        <Link to="/" className="logo">
          Abgrat
        </Link>
      </header>
      <main className="page gdpr-page">
        <GdprContent language={currentLang} />
      </main>
      <Footer currentLang={currentLang} />
    </div>
  );
};

export default GdprPage;