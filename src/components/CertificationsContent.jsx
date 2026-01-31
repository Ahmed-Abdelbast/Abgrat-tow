import React from 'react';
import '../styles/certifications.css';

const CertificationsContent = ({ language }) => {
  const content = {
    en: {
      title: "Compliance & Readiness",
      subtitle: "Compliance alignment and certification readiness are part of Abgrat's long-term strategy.",
      description: "Abgrat operates with a strong focus on security, privacy, and regulatory awareness. While formal certifications are not currently claimed, our systems are designed to align with widely recognized industry and healthcare standards.",
      items: [
        "GDPR-aligned data protection principles",
        "HIPAA-oriented clinical security practices",
        "Secure-by-design infrastructure and access controls"
      ],
      note: "Formal certifications, audits, and third-party validations may be pursued in collaboration with healthcare institutions and regulatory-aware partners as Abgrat continues to scale."
    },
    ar: {
      title: "الامتثال والاستعداد",
      subtitle: "يتضمن الالتزام بالمعايير والاستعداد للحصول على الشهادات جزءًا من استراتيجية Abgrat طويلة الأمد.",
      description: "تركز Abgrat على الأمان والخصوصية والوعي التنظيمي بشكل كبير. بينما لا يتم المطالبة بالشهادات الرسمية حاليًا، تم تصميم أنظمتنا لتتوافق مع معايير الصناعة والرعاية الصحية المعترف بها عالميًا.",
      items: [
        "مبادئ حماية البيانات المتوافقة مع GDPR",
        "ممارسات الأمان السريري وفق HIPAA",
        "بنية تحتية آمنة ومراقبة وصول مصممة بعناية"
      ],
      note: "يمكن متابعة الشهادات الرسمية والتدقيقات والتحقق من طرف ثالث بالتعاون مع المؤسسات الصحية والشركاء الواعيين باللوائح مع استمرار Abgrat في التوسع."
    }
  };

  const langContent = content[language];

  return (
    <main className="page certifications-page">
      <div>
        <h1>{langContent.title}</h1>
        <p className="subtitle">{langContent.subtitle}</p>

        <div className="card">
          <p>{langContent.description}</p>

          <div className="list">
            {langContent.items.map((item, index) => (
              <div key={index} className="list-item">
                <i className="fas fa-check-circle"></i>
                {item}
              </div>
            ))}
          </div>

          <p className="note">{langContent.note}</p>
        </div>
      </div>
    </main>
  );
};

export default CertificationsContent;