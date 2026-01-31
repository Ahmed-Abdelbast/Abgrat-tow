import React from 'react';
import { useAccessibility } from '../context/AccessibilityContext';
import { useLanguage } from '../context/LanguageContext';

const AccessibilityBar = () => {
  const {
    preferencesOpen,
    reduceMotion,
    highContrast,
    fontSize,
    togglePreferences,
    toggleReduceMotion,
    toggleHighContrast,
    handleFontSizeChange
  } = useAccessibility();

  const { currentLang } = useLanguage();

  return (
    <>
      <div className="accessibility-bar">
        <button 
          className="accessibility-btn" 
          id="preferencesBtn"
          onClick={togglePreferences}
          aria-expanded={preferencesOpen}
          aria-label={currentLang === 'ar' ? 'فتح تفضيلات الوصول' : 'Open accessibility preferences'}
        >
          <i className="fas fa-universal-access"></i>
          <span className="btn-text" id="prefBtnTxt">
            {currentLang === 'ar' ? 'التفضيلات' : 'Preferences'}
          </span>
        </button>
      </div>

      <div 
        className={`preferences-panel ${preferencesOpen ? 'active' : ''}`}
        id="preferencesPanel"
        role="dialog"
        aria-label={currentLang === 'ar' ? 'تفضيلات الوصول' : 'Accessibility preferences'}
      >
        <div className="preference-option">
          <input 
            type="checkbox" 
            id="reduceMotion"
            checked={reduceMotion}
            onChange={toggleReduceMotion}
          />
          <label htmlFor="reduceMotion">
            <i className="fas fa-running"></i>
            <span id="reduceMotionTxt">
              {currentLang === 'ar' ? 'تقليل الحركة' : 'Reduce Motion'}
            </span>
          </label>
        </div>
        
        <div className="preference-option">
          <input 
            type="checkbox" 
            id="increaseContrast"
            checked={highContrast}
            onChange={toggleHighContrast}
          />
          <label htmlFor="increaseContrast">
            <i className="fas fa-contrast"></i>
            <span id="highContrastTxt">
              {currentLang === 'ar' ? 'تباين عالي' : 'High Contrast'}
            </span>
          </label>
        </div>
        
        <div className="preference-option">
          <label htmlFor="fontSize">
            <i className="fas fa-text-height"></i>
            <span id="fontSizeTxt">
              {currentLang === 'ar' ? 'حجم الخط' : 'Font Size'}
            </span>
          </label>
          <input 
            type="range" 
            id="fontSize" 
            min="12" 
            max="24" 
            value={fontSize}
            onChange={(e) => handleFontSizeChange(parseInt(e.target.value))}
          />
        </div>
      </div>
    </>
  );
};

export default AccessibilityBar;