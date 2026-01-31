import React from 'react';

const HipaaContent = ({ language }) => {
  const content = {
    en: {
      title: "HIPAA Compliance",
      paragraphs: [
        "Abgrat is architected to support HIPAA-aligned clinical workflows, with a strong focus on safeguarding protected health information (PHI).",
        "Our security model emphasizes data minimization, controlled access, and encrypted data handling across all system components."
      ],
      listItems: [
        { icon: "fas fa-lock", text: "Encryption of sensitive data at rest and in transit" },
        { icon: "fas fa-user-shield", text: "Role-based access control for clinical environments" },
        { icon: "fas fa-shield-halved", text: "Secure infrastructure designed for healthcare use cases" }
      ],
      note: "While Abgrat is not presented as a certified HIPAA product, compliance alignment and formal validation are actively pursued in collaboration with healthcare partners."
    },
    ar: {
      title: "امتثال HIPAA",
      paragraphs: [
        "تم تصميم منصة Abgrat لدعم سير العمل السريري المتوافق مع HIPAA، مع تركيز قوي على حماية المعلومات الصحية المحمية (PHI).",
        "يؤكد نموذج الأمان لدينا على تقليل البيانات المستخدمة، التحكم في الوصول، ومعالجة البيانات المشفرة في جميع مكونات النظام."
      ],
      listItems: [
        { icon: "fas fa-lock", text: "تشفير البيانات الحساسة أثناء التخزين والنقل" },
        { icon: "fas fa-user-shield", text: "التحكم في الوصول بناءً على الدور في البيئات السريرية" },
        { icon: "fas fa-shield-halved", text: "بنية تحتية آمنة مصممة للاستخدام في الرعاية الصحية" }
      ],
      note: "بينما لا تُقدم Abgrat كمنتج HIPAA معتمد، يتم متابعة التوافق والتحقق الرسمي بالتعاون مع شركاء الرعاية الصحية."
    }
  };

  const langContent = content[language];

  return (
    <>
      <h1>{langContent.title}</h1>
      <div className="card">
        {langContent.paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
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

export default HipaaContent;