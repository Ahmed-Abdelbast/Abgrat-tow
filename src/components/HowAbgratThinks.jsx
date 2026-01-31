import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const HowAbgratThinks = () => {
  const { currentLang } = useLanguage();

  return (
    <section className="how-thinks-section" id="hybrid-ai">
      <div className="container">
        <div className="thinks-header">
          <h2 id="thinksTitle">
            {currentLang === 'ar' 
              ? 'كيف يُفكر أبقراط — لا يتنبأ فقط' 
              : 'How Abgrat Thinks — Not Just Predicts'
            }
          </h2>
          <p className="thinks-subtitle" id="thinksSubtitle">
            {currentLang === 'ar'
              ? 'نهج متعدد الطبقات للذكاء السريري يحاكي الاستدلال الطبي الخبير'
              : 'A multi-layered approach to clinical intelligence that mimics expert medical reasoning'
            }
          </p>
        </div>

        <div className="thinking-points">
          <div className="thinking-point">
            <div className="point-icon">
              <i className="fas fa-book-medical"></i>
            </div>
            <h4 id="point1Title">
              {currentLang === 'ar' ? 'منطق سريري قائم على القواعد' : 'Rule-based Clinical Logic'}
            </h4>
            <p id="point1Desc">
              {currentLang === 'ar'
                ? 'مرتكز على المبادئ التوجيهية والبروتوكولات الطبية المعتمدة، مما يضمن اتخاذ قرارات قائمة على الأدلة.'
                : 'Grounded in established medical guidelines and protocols, ensuring evidence-based decision making.'
              }
            </p>
          </div>

          <div className="thinking-point">
            <div className="point-icon">
              <i className="fas fa-project-diagram"></i>
            </div>
            <h4 id="point2Title">
              {currentLang === 'ar' ? 'استدلال احتمالي' : 'Probabilistic Reasoning'}
            </h4>
            <p id="point2Desc">
              {currentLang === 'ar'
                ? 'يحلل الحالات المعقدة متعددة الأعراض بنمذجة عدم اليقين وترجيح التشخيص التفاضلي.'
                : 'Analyzes complex, multi-symptom cases with uncertainty modeling and differential diagnosis weighting.'
              }
            </p>
          </div>

          <div className="thinking-point">
            <div className="point-icon">
              <i className="fas fa-brain"></i>
            </div>
            <h4 id="point3Title">
              {currentLang === 'ar' ? 'نماذج ذكاء اصطناعي واعية بالسياق' : 'Context-Aware AI Models'}
            </h4>
            <p id="point3Desc">
              {currentLang === 'ar'
                ? 'تُفكر في السيناريوهات السريرية الحقيقية، مع مراعاة تاريخ المريض، والأمراض المصاحبة، وسياق العلاج.'
                : 'Reason within real clinical scenarios, considering patient history, comorbidities, and treatment context.'
              }
            </p>
          </div>
        </div>

        <div className="thinking-conclusion">
          <h4 id="conclusionTitle">
            {currentLang === 'ar'
              ? 'أبقراط يُفكر كطبيب، وليس مجرد محرك تنبؤ'
              : 'Abgrat thinks like a clinician, not just a prediction engine'
            }
          </h4>
          <p id="conclusionDesc">
            {currentLang === 'ar'
              ? 'نحن نربط الفجوة بين المعرفة الطبية الحتمية والاستدلال الذكي التكيفي، مما يخلق نظامًا يفهم "السبب" وراء القرارات الطبية.'
              : 'We bridge the gap between deterministic medical knowledge and adaptive AI reasoning, creating a system that understands the "why" behind medical decisions.'
            }
          </p>
        </div>
      </div>
    </section>
  );
};

export default HowAbgratThinks;