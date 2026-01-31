import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import InvestorsContent from '../components/InvestorsContent';
import InvestorForm from '../components/InvestorForm';
import '../styles/investors.css';
import { Link } from 'react-router-dom';

const InvestorsPage = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState('');
  const [popupType, setPopupType] = useState('success');


  

  const showPopupMessage = (message, type = 'success') => {
    setPopupMessage(message);
    setPopupType(type);
    setShowPopup(true);
    
    setTimeout(() => {
      setShowPopup(false);
    }, 3000);
  };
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
    <div className="investors-app" lang={currentLang} dir={currentLang === 'ar' ? 'rtl' : 'ltr'}>
      {showPopup && (
        <div className={`popup-message ${popupType}`}>
          {popupMessage}
        </div>
      )}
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
      <div className="main-container investors-container">
        <InvestorsContent language={currentLang} />
        <InvestorForm 
          language={currentLang} 
          showPopupMessage={showPopupMessage}
        />
      </div>
      <Footer currentLang={currentLang} />
    </div>
  );
};

export default InvestorsPage;