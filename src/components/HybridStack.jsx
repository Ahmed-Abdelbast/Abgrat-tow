import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const HybridStack = () => {
  const { currentLang } = useLanguage();

  return (
    <section className="hybrid-stack-section" id="investors">
      <div className="container">
        <div className="stack-header">
          <h2 id="stackTitle">
            {currentLang === 'ar' 
              ? 'بنية الذكاء الاصطناعي الطبي الهجين' 
              : 'Hybrid Medical AI Stack'
            }
          </h2>
          <p className="stack-subtitle" id="stackSubtitle">
            {currentLang === 'ar'
              ? 'بنية ثلاثية الطبقات تجمع الخبرة السريرية مع قدرات الذكاء الاصطناعي المتقدمة'
              : 'Three-layer architecture combining clinical expertise with advanced AI capabilities'
            }
          </p>
        </div>

        <div className="stack-layers">
          {/* Layer 1 */}
          <div className="layer layer1">
            <div className="layer-number">01</div>
            <div className="layer-info">
              <div className="layer-title">
                <h3 id="layer1Title">
                  {currentLang === 'ar' ? 'نواة المنطق السريري' : 'Clinical Logic Core'}
                </h3>
                <span className="layer-badge" id="layer1Badge">
                  {currentLang === 'ar' ? 'حتمي' : 'Deterministic'}
                </span>
              </div>
              <p id="layer1Desc">
                {currentLang === 'ar'
                  ? 'أساس المعرفة الطبية المشفرة كقواعد، مبادئ توجيهية، وأشجار قرار للاستدلال الموثوق القائم على الأدلة.'
                  : 'Foundation of medical knowledge encoded as rules, guidelines, and decision trees for reliable, evidence-based reasoning.'
                }
              </p>
              <div className="layer-features">
                <span className="layer-feature" id="layer1Feature1">
                  {currentLang === 'ar' ? 'قواعد طبية' : 'Medical rules'}
                </span>
                <span className="layer-feature" id="layer1Feature2">
                  {currentLang === 'ar' ? 'مبادئ توجيهية سريرية' : 'Clinical guidelines'}
                </span>
                <span className="layer-feature" id="layer1Feature3">
                  {currentLang === 'ar' ? 'أشجار قرار' : 'Decision trees'}
                </span>
              </div>
            </div>
          </div>

          {/* Layer 2 */}
          <div className="layer layer2">
            <div className="layer-number">02</div>
            <div className="layer-info">
              <div className="layer-title">
                <h3 id="layer2Title">
                  {currentLang === 'ar' ? 'طبقة الذكاء التكيفي' : 'Adaptive Intelligence Layer'}
                </h3>
                <span className="layer-badge" id="layer2Badge">
                  {currentLang === 'ar' ? 'احتمالي' : 'Probabilistic'}
                </span>
              </div>
              <p id="layer2Desc">
                {currentLang === 'ar'
                  ? 'نماذج تعلم آلي تتعرف على الأنماط، وتصنف المخاطر، وتتكيف مع السيناريوهات السريرية المعقدة التي تتجاوز المنطق القائم على القواعد.'
                  : 'Machine learning models that recognize patterns, stratify risk, and adapt to complex clinical scenarios beyond rule-based logic.'
                }
              </p>
              <div className="layer-features">
                <span className="layer-feature" id="layer2Feature1">
                  {currentLang === 'ar' ? 'نماذج تعلم آلي' : 'Machine learning models'}
                </span>
                <span className="layer-feature" id="layer2Feature2">
                  {currentLang === 'ar' ? 'التعرف على الأنماط' : 'Pattern recognition'}
                </span>
                <span className="layer-feature" id="layer2Feature3">
                  {currentLang === 'ar' ? 'تصنيف المخاطر' : 'Risk stratification'}
                </span>
              </div>
            </div>
          </div>

          {/* Layer 3 */}
          <div className="layer layer3">
            <div className="layer-number">03</div>
            <div className="layer-info">
              <div className="layer-title">
                <h3 id="layer3Title">
                  {currentLang === 'ar' ? 'محرك السياق السريري' : 'Clinical Context Engine'}
                </h3>
                <span className="layer-badge" id="layer3Badge">
                  {currentLang === 'ar' ? 'سياقي' : 'Contextual'}
                </span>
              </div>
              <p id="layer3Desc">
                {currentLang === 'ar'
                  ? 'يدمج تاريخ المريض، وتطور الأعراض، والبيانات في الوقت الفعلي للاستدلال السريري الشامل.'
                  : 'Integrates patient history, symptom progression, and real-time data for comprehensive clinical reasoning.'
                }
              </p>
              <div className="layer-features">
                <span className="layer-feature" id="layer3Feature1">
                  {currentLang === 'ar' ? 'ارتباط تاريخ المريض' : 'Patient history correlation'}
                </span>
                <span className="layer-feature" id="layer3Feature2">
                  {currentLang === 'ar' ? 'تتبع تطور الأعراض' : 'Symptom progression tracking'}
                </span>
                <span className="layer-feature" id="layer3Feature3">
                  {currentLang === 'ar' ? 'استدلال سريري في الوقت الفعلي' : 'Real-time clinical reasoning'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HybridStack;