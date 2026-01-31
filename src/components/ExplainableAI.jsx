import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const ExplainableAI = () => {
  const { currentLang } = useLanguage();

  return (
    <section className="explainable-section">
      <div className="container">
        <div className="explainable-box">
          <h3 className="explainable-title">
            <i className="fas fa-eye"></i>
            <span id="explainableTitle">
              {currentLang === 'ar'
                ? 'أبقراط لا يعتمد على الذكاء الاصطناعي الصندوق الأسود'
                : 'Abgrat does not rely on black-box AI'
              }
            </span>
          </h3>
          <p className="explainable-subtitle" id="explainableSubtitle">
            {currentLang === 'ar'
              ? 'ذكاء قابل للتفسير، قابل للتدقيق، وموثوق سريريًا'
              : 'Explainable, auditable, and clinically trusted intelligence'
            }
          </p>
          <p className="explainable-description" id="explainableDescription">
            {currentLang === 'ar'
              ? 'كل توصية يمكن تتبعها إلى مصدرها الطبي. تضمن بنيتنا الهجينة الشفافية حيث يفشل الذكاء الاصطناعي التقليدي، مما يبني الثقة مع الأطباء والتوافق مع اللوائح الطبية.'
              : 'Every recommendation is traceable to its medical source. Our hybrid architecture ensures transparency where traditional AI fails, building trust with clinicians and compliance with medical regulations.'
            }
          </p>
        </div>
      </div>
    </section>
  );
};

export default ExplainableAI;