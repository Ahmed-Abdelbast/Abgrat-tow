import React from 'react';

const InvestorsContent = ({ language }) => {
  const content = {
    en: {
      title: "For Investors",
      subtitle: "Private access — institutional review only.",
      cards: [
        {
          icon: "fa-solid fa-triangle-exclamation",
          title: "The Problem",
          description: "Current medical AI systems predict — they don't reason. They find patterns but can't explain their conclusions. This fundamental limitation prevents adoption in clinical settings where explainability is non-negotiable."
        },
        {
          icon: "fa-solid fa-brain",
          title: "The Shift",
          description: "Abgrat represents a paradigm shift from prediction to clinical intelligence. We're building AI that reasons through problems the way expert physicians do, with full transparency at every step."
        },
        {
          icon: "fa-solid fa-chart-line",
          title: "Market Opportunity",
          description: "The global clinical decision support market is projected to exceed $2B by 2027. But the real opportunity is capturing the trust of clinical institutions — something current solutions have failed to achieve."
        }
      ],
      quote: "“No inflated numbers. Just maturity.”"
    },
    ar: {
      title: "للمستثمرين",
      subtitle: "الوصول الخاص — للمراجعة المؤسسية فقط.",
      cards: [
        {
          icon: "fa-solid fa-triangle-exclamation",
          title: "المشكلة",
          description: "أنظمة الذكاء الاصطناعي الطبية الحالية تتنبأ — لكنها لا تفكر. تجد أنماطًا لكنها لا تفسر استنتاجاتها. هذا القيد الأساسي يمنع الاعتماد في البيئات السريرية حيث الشرح أمر غير قابل للتفاوض."
        },
        {
          icon: "fa-solid fa-brain",
          title: "التحول",
          description: "يمثل Abgrat تحولاً جذرياً من التنبؤ إلى الذكاء السريري. نحن نبني ذكاءً اصطناعياً يفكر في المشكلات كما يفعل الأطباء الخبراء، مع الشفافية الكاملة في كل خطوة."
        },
        {
          icon: "fa-solid fa-chart-line",
          title: "فرصة السوق",
          description: "من المتوقع أن يتجاوز السوق العالمي لدعم اتخاذ القرار السريري 2 مليار دولار بحلول 2027. لكن الفرصة الحقيقة هي كسب ثقة المؤسسات السريرية — وهو ما فشلت الحلول الحالية في تحقيقه."
        }
      ],
      quote: "“لا أرقام مبالغ فيها. فقط النضج.”"
    }
  };

  const langContent = content[language];

  return (
    <>
      <h1>{langContent.title}</h1>
      <p className="subtitle">{langContent.subtitle}</p>
      
      {langContent.cards.map((card, index) => (
        <div key={index} className="card">
          <div className="card-header">
            <i className={card.icon}></i>
            <h2>{card.title}</h2>
          </div>
          <p>{card.description}</p>
        </div>
      ))}
      
      <blockquote>{langContent.quote}</blockquote>
    </>
  );
};

export default InvestorsContent;