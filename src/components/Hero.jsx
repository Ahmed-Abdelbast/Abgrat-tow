import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

const Hero = () => {
  const { currentLang } = useLanguage();
  const [modalOpen, setModalOpen] = useState(false);

  const openModal = () => {
    setModalOpen(true);
  };

  return (
    <section className="hero" role="main">
      <div className="container">
        <p className="distinction" role="heading" aria-level="2">
          <i className="fas fa-brain"></i>
          <span id="distinctionTxt">
            {currentLang === 'ar' 
              ? 'ليس مساعد ذكاء اصطناعي. نظام استدلال سريري.' 
              : 'Not an AI assistant. A clinical reasoning system.'
            }
          </span>
        </p>

        <p className="hybrid-architecture">
          <i className="fas fa-sitemap"></i>
          <span id="hybridArchitectureTxt">
            {currentLang === 'ar'
              ? 'مدعوم ببنية ذكاء طبي هجينة'
              : 'Powered by a Hybrid Clinical Intelligence Architecture'
            }
          </span>
        </p>

        <p className="hybrid-description" id="hybridDescriptionTxt">
          {currentLang === 'ar'
            ? 'تجمع بين المنطق الطبي الحتمي والتفكير الذكي التكيفي'
            : 'Combining deterministic medical logic with adaptive AI reasoning'
          }
        </p>

        <div className="headline">
          <h1>
            <span className="line1" id="line1Txt">
              {currentLang === 'ar' ? 'ذكاء طبي' : 'Medical Intelligence'}
            </span>
            <span className="line2" id="line2Txt">
              {currentLang === 'ar' ? 'مبني للاستدلال السريري' : 'Built for Clinical Reasoning'}
            </span>
          </h1>
        </div>

        <p className="context">
          <i className="fas fa-stethoscope"></i>
          <span id="contextTxt">
            {currentLang === 'ar'
              ? 'يُفكِّر داخل السياق السريري'
              : 'That Thinks in Clinical Context'
            }
          </span>
        </p>

        <div className="core-box">
          <h3>
            <i className="fas fa-cogs"></i>
            <span id="coreBoxTitle">
              {currentLang === 'ar' ? 'نواة الاستدلال الطبي' : 'Medical Reasoning Core'}
            </span>
          </h3>
          <div className="process" aria-label={currentLang === 'ar' ? 'عملية الاستدلال السريري' : 'Clinical reasoning process'}>
            <span className="word1" role="term">
              <i className="fas fa-search"></i>
              <span className="process-text" id="word1Txt">
                {currentLang === 'ar' ? 'تحليل' : 'Analyze'}
              </span>
            </span>
            <span className="arrow arrow1" aria-hidden="true">→</span>
            <span className="word2" role="term">
              <i className="fas fa-link"></i>
              <span className="process-text" id="word2Txt">
                {currentLang === 'ar' ? 'ربط' : 'Correlate'}
              </span>
            </span>
            <span className="arrow arrow2" aria-hidden="true">→</span>
            <span className="word3" role="term">
              <i className="fas fa-check-circle"></i>
              <span className="process-text" id="word3Txt">
                {currentLang === 'ar' ? 'تحقق' : 'Validate'}
              </span>
            </span>
          </div>
          <div className="text-medical">
            <p id="textMedical">
              {currentLang === 'ar'
                ? 'يختلف هذا عن مطابقة الأنماط والاستدلال السريري.'
                : 'this is different between pattern matching and clinical reasoning'
              }
            </p>
          </div>
        </div>

        <div className="cta-section">
          <button 
            className="cta-button" 
            id="mainCta"
            onClick={openModal}
          >
            <i className="fas fa-rocket"></i>
            <span id="mainCtaTxt">
              {currentLang === 'ar' ? 'طلب الوصول' : 'Request Access'}
            </span>
          </button>
          <p className="cta-subtext">
            <i className="fas fa-user-md"></i>
            <span id="ctaSubtextTxt">
              {currentLang === 'ar'
                ? 'للأطباء والباحثين والمؤسسات الطبية'
                : 'For clinicians, researchers, and medical institutions'
              }
            </span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;