import React from 'react';

const SecurityComplianceContent = ({ language }) => {
  const content = {
    ar: {
      title: "الأمان والامتثال",
      subtitle: "الخصوصية والأمان هما أساس هندسة الذكاء السريري في Abgrat.",
      description: "تم تصميم Abgrat مع وضع الخصوصية والأمان في الاعتبار. تدعم هندسته البيئات السريرية الآمنة والتعامل المسؤول مع البيانات الطبية.",
      listItems: [
        { icon: "fas fa-check-circle", text: "متطلبات حماية البيانات وفق GDPR" },
        { icon: "fas fa-check-circle", text: "بيئات سريرية متوافقة مع HIPAA" }
      ],
      note: "يتم السعي للحصول على الشهادات الرسمية والتدقيق الأمني بالشراكة مع المؤسسات الصحية كجزء من استراتيجية الامتثال طويلة المدى لـ Abgrat."
    },
    en: {
      title: "Security & Compliance",
      subtitle: "Privacy and security are foundational to Abgrat's clinical intelligence architecture.",
      description: "Abgrat is designed with privacy and security as foundational principles. Our architecture supports secure clinical environments and responsible handling of medical data.",
      listItems: [
        { icon: "fas fa-check-circle", text: "GDPR data protection requirements" },
        { icon: "fas fa-check-circle", text: "HIPAA-compliant clinical environments" }
      ],
      note: "Formal certifications and security audits are pursued in partnership with healthcare institutions as part of Abgrat's long-term compliance strategy."
    }
  };

  const langContent = content[language];

  return (
    <>
      <h1>{langContent.title}</h1>
      <p className="subtitle">{langContent.subtitle}</p>

      <div className="card">
        <p>{langContent.description}</p>

        <div className="list">
          {langContent.listItems.map((item, index) => (
            <div key={index} className="list-item">
              <i className={item.icon}></i>
              {item.text}
            </div>
          ))}
        </div>

        <p className="note">{langContent.note}</p>
      </div>
    </>
  );
};

export default SecurityComplianceContent;