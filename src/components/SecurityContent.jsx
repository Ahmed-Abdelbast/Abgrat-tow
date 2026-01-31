import React from 'react';

const SecurityContent = ({ language }) => {
  const content = {
    ar: {
      title: "الأمان والامتثال",
      subtitle: "الأمان ليس طبقة فوق Abgrat – بل هو جزء أساسي من بنيته. بنية النظام متوافقة مع HIPAA وGDPR من الأساس، لضمان حماية بيانات الرعاية الصحية في كل خطوة.",
      cards: [
        { icon: "fas fa-shield-alt", title: "متوافق مع HIPAA & GDPR", description: "البنية مصممة من البداية لتلبية معايير HIPAA وGDPR وغيرها من متطلبات حماية بيانات الرعاية الصحية." },
        { icon: "fas fa-trash-alt", title: "عدم الاحتفاظ بالبيانات", description: "لا يتم تخزين بيانات المرضى بعد المعالجة. يتم التخلص من البيانات بشكل آمن وفق سياسات صارمة." },
        { icon: "fas fa-lock", title: "تشفير شامل", description: "جميع البيانات أثناء النقل والتخزين مشفرة باستخدام بروتوكولات معتمدة لحماية البيانات." },
        { icon: "fas fa-file-alt", title: "تتبع كامل", description: "سجلات كاملة للوصول للنظام ومعالجة البيانات لضمان الامتثال لمعايير الرعاية الصحية." },
        { icon: "fas fa-user-shield", title: "إدارة الوصول", description: "تحكم بالأدوار وصلاحيات دقيقة. أنت تتحكم بمن يمكنه الوصول ومتى وكيف." },
        { icon: "fas fa-ban", title: "لا تدريب على بيانات خاصة", description: "Abgrat لا يستخدم بيانات المرضى في التدريب، وتُستخدم البيانات فقط للاستدلال." },
        { icon: "fas fa-cogs", title: "الأمان في البنية", description: "كل مكون مصمم مع مراعاة الأمان من استقبال البيانات حتى عرض النتائج.", fullWidth: true }
      ],
      standards: ["HIPAA", "GDPR", "SOC 2", "ISO 27001"],
      note: "تم تصميم Abgrat للامتثال لأعلى معايير حماية البيانات في الرعاية الصحية. هو نظام دعم القرار السريري ولا يتخذ قرارات طبية مستقلة."
    },
    en: {
      title: "Security & Compliance",
      subtitle: "Security is not layered on top of Abgrat — it is built into its core. Our architecture is HIPAA & GDPR aligned from the ground up, ensuring healthcare data is protected at every step.",
      cards: [
        { icon: "fas fa-shield-alt", title: "HIPAA & GDPR Aligned", description: "Architecture designed from the ground up to meet HIPAA, GDPR, and other healthcare data protection regulations." },
        { icon: "fas fa-trash-alt", title: "Zero Data Retention", description: "No patient data is stored after processing. Data is securely discarded according to strict data handling policies." },
        { icon: "fas fa-lock", title: "End-to-End Encryption", description: "All data in transit and at rest is encrypted using industry-standard protocols, protecting your data at every step." },
        { icon: "fas fa-file-alt", title: "Full Auditability", description: "Complete audit trails for system access and data processing, ensuring compliance with healthcare regulations." },
        { icon: "fas fa-user-shield", title: "Access Governance", description: "Role-based access control with granular permissions. You control who can access what, when, and how." },
        { icon: "fas fa-ban", title: "No Training on Private Data", description: "Abgrat never uses patient data for model training. Your data is used only for inference." },
        { icon: "fas fa-cogs", title: "Security by Architecture", description: "Every component is designed with security as a primary consideration, from data intake to result delivery.", fullWidth: true }
      ],
      standards: ["HIPAA", "GDPR", "SOC 2", "ISO 27001"],
      note: "Abgrat is architected to align with the most stringent healthcare data protection standards. It is a clinical decision-support system and does not provide autonomous medical decisions."
    }
  };

  const langContent = content[language];

  return (
    <>
      <h1>{langContent.title}</h1>
      <p className="subtitle">{langContent.subtitle}</p>

      <div className="cards-grid">
        {langContent.cards.map((card, index) => (
          <div 
            key={index} 
            className={`card ${card.fullWidth ? 'full-width' : ''}`}
          >
            <i className={`${card.icon} card-icon`}></i>
            <h3>{card.title}</h3>
            <p>{card.description}</p>
          </div>
        ))}
      </div>

      <div className="standards">
        {langContent.standards.map((standard, index) => (
          <div key={index} className="standard-item">
            {standard}
          </div>
        ))}
      </div>

      <p className="note">{langContent.note}</p>
    </>
  );
};

export default SecurityContent;