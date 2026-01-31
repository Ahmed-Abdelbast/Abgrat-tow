import React from 'react';

const GdprContent = ({ language }) => {
  const content = {
    en: {
      title: "GDPR Information",
      paragraphs: [
        "Abgrat is designed with data protection and user privacy at its core, aligning with the principles outlined in the General Data Protection Regulation (GDPR).",
        "Our systems are built to ensure transparency, data minimization, and responsible handling of personal data across all platform operations."
      ],
      listItems: [
        { icon: "fas fa-user-lock", text: "Lawful and transparent processing of personal data" },
        { icon: "fas fa-database", text: "Data minimization and purpose limitation" },
        { icon: "fas fa-shield", text: "Secure storage and controlled access to user information" }
      ],
      note: "GDPR alignment is continuously evaluated and refined as part of Abgrat’s commitment to privacy-by-design and collaboration with regulatory-aware partners."
    },
    ar: {
      title: "معلومات GDPR",
      paragraphs: [
        "تم تصميم منصة Abgrat مع مراعاة حماية البيانات وخصوصية المستخدم، بما يتوافق مع المبادئ الواردة في اللائحة العامة لحماية البيانات (GDPR).",
        "تم بناء أنظمتنا لضمان الشفافية، وتقليل البيانات المستخدمة، والتعامل المسؤول مع البيانات الشخصية في جميع عمليات المنصة."
      ],
      listItems: [
        { icon: "fas fa-user-lock", text: "معالجة البيانات الشخصية بشكل قانوني وشفاف" },
        { icon: "fas fa-database", text: "تقليل البيانات للغرض المحدد" },
        { icon: "fas fa-shield", text: "تخزين آمن والتحكم في الوصول إلى معلومات المستخدم" }
      ],
      note: "يتم تقييم التوافق مع GDPR باستمرار وتحسينه ضمن التزام Abgrat بالخصوصية حسب التصميم والتعاون مع شركاء واعين للوائح التنظيمية."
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

export default GdprContent;