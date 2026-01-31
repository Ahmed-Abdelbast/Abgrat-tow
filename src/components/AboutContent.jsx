import React from 'react';

const AboutContent = ({ currentLang }) => {
  const content = {
    en: {
      title: "About Abgrat",
      subtitle: "Abgrat was created to solve a fundamental problem in medical AI: systems that predict, but do not reason.",
      visionTitle: "Our Vision",
      visionText1: "We're building a system that understands medicine the way a clinician does — through reasoning, context, and explainable logic.",
      visionText2: "The goal isn't to replace physicians. It's to augment their capabilities with a layer of clinical intelligence.",
      quote: "The future of medical AI isn't about more predictions. It's about systems that can think — and show their work.",
      approachTitle: "Our Approach",
      principles: [
        {
          title: "Medical Intelligence ≠ Medical AI",
          text: "Most medical AI systems are pattern matchers. True intelligence requires understanding causation and context."
        },
        {
          title: "Reasoning Over Prediction",
          text: "Prediction tells you what might happen. Reasoning tells you why."
        },
        {
          title: "Explainability Over Black Boxes",
          text: "A system clinicians can't understand is one they can't trust."
        }
      ],
      ctaTitle: "Join our mission",
      ctaText: "We're building a new layer of medical intelligence.",
      careersLink: "View Careers",
      contactLink: "Contact Us"
    },
    ar: {
      title: "عن أبقراط",
      subtitle: "تم إنشاء Abgrat لحل مشكلة جوهرية في الذكاء الاصطناعي الطبي: أنظمة تتنبأ دون أن تفهم أو تفسر.",
      visionTitle: "رؤيتنا",
      visionText1: "نحن نبني نظامًا يفهم الطب كما يفهمه الطبيب — من خلال التحليل المنطقي، والسياق، والتفسير الواضح.",
      visionText2: "الهدف ليس استبدال الأطباء، بل تعزيز قدراتهم بطبقة من الذكاء الطبي المتقدم.",
      quote: "مستقبل الذكاء الاصطناعي الطبي لا يعتمد على التنبؤ فقط، بل على أنظمة تفكر — وتشرح كيف وصلت إلى قراراتها.",
      approachTitle: "منهجنا",
      principles: [
        {
          title: "الذكاء الطبي ≠ الذكاء الاصطناعي الطبي",
          text: "معظم أنظمة الذكاء الطبي تعتمد على مطابقة الأنماط، بينما الذكاء الحقيقي يتطلب فهم السبب والسياق."
        },
        {
          title: "التحليل قبل التنبؤ",
          text: "التنبؤ يخبرك بما قد يحدث، أما التحليل فيخبرك لماذا."
        },
        {
          title: "الشفافية قبل الصناديق السوداء",
          text: "النظام الذي لا يستطيع الطبيب فهمه، هو نظام لا يمكن الوثوق به."
        }
      ],
      ctaTitle: "انضم إلى مهمتنا",
      ctaText: "نحن نبني طبقة جديدة من الذكاء الطبي.",
      careersLink: "الوظائف",
      contactLink: "تواصل معنا"
    }
  };

  const langContent = content[currentLang];

  return (
    <main className="about-page-content">
      <h1>{langContent.title}</h1>
      <p className="subtitle">{langContent.subtitle}</p>

      <div className="card">
        <div className="section">
          <h2>{langContent.visionTitle}</h2>
          <p>{langContent.visionText1}</p>
          <p>{langContent.visionText2}</p>
        </div>

        <blockquote>{langContent.quote}</blockquote>

        <div className="section">
          <h2>{langContent.approachTitle}</h2>

          <div className="principles">
            {langContent.principles.map((principle, index) => (
              <div className="principle" key={index}>
                <h3>{principle.title}</h3>
                <p>{principle.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="cta">
          <h3>{langContent.ctaTitle}</h3>
          <p>{langContent.ctaText}</p>
          <a href="careers.html">{langContent.careersLink}</a>
          <a href="contact.html">{langContent.contactLink}</a>
        </div>
      </div>
    </main>
  );
};

export default AboutContent;