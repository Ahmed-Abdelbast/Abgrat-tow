import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const Header = () => {
  const { currentLang, toggleLanguage } = useLanguage();

  return (
    <header className="header" role="banner">
      <a href="#" className="logo">
        <div className="logo-placeholder">A</div>
        <span className="logo-text">Abgrat</span>
      </a>

      <div className="header-cta">
        <a href="#request-access3"></a>
      </div>

      <button 
        className="lang-switcher" 
        onClick={toggleLanguage}
        id="langBtn"
        aria-label={currentLang === 'ar' ? 'تبديل اللغة' : 'Switch language'}
      >
        <i className="fas fa-language"></i>
        <span className="lang-text" id="langTxt">
          {currentLang === 'ar' ? 'AR | EN' : 'EN | AR'}
        </span>
      </button>
    </header>
  );
};

export default Header;