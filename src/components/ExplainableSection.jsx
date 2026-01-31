import React from 'react';
import { translations } from '../translations';

const ExplainableSection = ({ currentLang }) => {
  const t = translations[currentLang];

  return (
    <section className="explainable-section">
      <div className="container">
        <div className="explainable-box">
          <h3 className="explainable-title">
            <i className="fas fa-eye"></i> <span>{t.explainableTitle}</span>
          </h3>
          <p className="explainable-subtitle">{t.explainableSubtitle}</p>
          <p className="explainable-description">{t.explainableDescription}</p>
        </div>
      </div>
    </section>
  );
};

export default ExplainableSection;