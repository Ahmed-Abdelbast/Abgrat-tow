import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import InsightsContent from '../components/InsightsContent';
import '../styles/insights.css';
import { Link } from 'react-router-dom';

const InsightsPage = () => {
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
    <div className="insights-app" lang={currentLang} dir={currentLang === 'ar' ? 'rtl' : 'ltr'}>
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
      <div className="main-container insights-container">
        <InsightsContent language={currentLang} />
      </div>
      <Footer currentLang={currentLang} />
    </div>
  );
};

export default InsightsPage;