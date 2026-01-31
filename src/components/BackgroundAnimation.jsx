import React from 'react';
import { useAccessibility } from '../context/AccessibilityContext';

const BackgroundAnimation = () => {
  const { reduceMotion } = useAccessibility();

  return (
    <div className={`animated-bg-logo ${reduceMotion ? 'reduced-motion' : ''}`} id="animatedBg" aria-hidden="true">
      <div className="bg-smart-ring"></div>
      <div className="bg-data-pulse"></div>
      <div className="bg-nodes">
        <div className="bg-node"></div>
        <div className="bg-node"></div>
        <div className="bg-node"></div>
        <div className="bg-node"></div>
      </div>
      <div className="bg-center">A</div>
    </div>
  );
};

export default BackgroundAnimation;