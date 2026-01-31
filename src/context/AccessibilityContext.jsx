import React, { createContext, useState, useContext, useEffect } from 'react';

const AccessibilityContext = createContext();

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error('useAccessibility must be used within AccessibilityProvider');
  }
  return context;
};

export const AccessibilityProvider = ({ children }) => {
  const [preferencesOpen, setPreferencesOpen] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [fontSize, setFontSize] = useState(16);

  useEffect(() => {
    // Load saved preferences
    const savedReduceMotion = localStorage.getItem('reduceMotion') === 'true';
    const savedHighContrast = localStorage.getItem('highContrast') === 'true';
    const savedFontSize = localStorage.getItem('fontSize');

    setReduceMotion(savedReduceMotion);
    setHighContrast(savedHighContrast);
    if (savedFontSize) {
      setFontSize(parseInt(savedFontSize));
      document.body.style.fontSize = savedFontSize;
    }

    // Check for reduced motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setReduceMotion(true);
    }
  }, []);

  const togglePreferences = () => {
    setPreferencesOpen(!preferencesOpen);
  };

  const toggleReduceMotion = () => {
    const newValue = !reduceMotion;
    setReduceMotion(newValue);
    localStorage.setItem('reduceMotion', newValue);
  };

  const toggleHighContrast = () => {
    const newValue = !highContrast;
    setHighContrast(newValue);
    localStorage.setItem('highContrast', newValue);
    document.body.classList.toggle('high-contrast', newValue);
  };

  const handleFontSizeChange = (value) => {
    const size = value + 'px';
    setFontSize(value);
    document.body.style.fontSize = size;
    localStorage.setItem('fontSize', size);
  };

  return (
    <AccessibilityContext.Provider value={{
      preferencesOpen,
      reduceMotion,
      highContrast,
      fontSize,
      togglePreferences,
      toggleReduceMotion,
      toggleHighContrast,
      handleFontSizeChange
    }}>
      {children}
    </AccessibilityContext.Provider>
  );
};