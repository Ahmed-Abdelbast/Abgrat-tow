import React from 'react';

const PrivacyPolicyContent = ({ language }) => {
  const content = {
    ar: {
      title: "🔒 سياسة الخصوصية – Privacy Policy",
      subtitle: "Abgrat – منصة الذكاء الطبي",
      sections: [
        {
          id: 1,
          title: "1. المقدمة",
          content: "في Abgrat (أبقراط)، نولي خصوصية المستخدمين أهمية قصوى، خاصةً عند التعامل مع بيانات صحية أو معلومات ذات طابع طبي. توضح سياسة الخصوصية هذه كيفية جمع البيانات، استخدامها، حمايتها، وحدود مشاركتها عند استخدامك للتطبيق أو أي من خدماته."
        },
        {
          id: 2,
          title: "2. طبيعة التطبيق",
          content: "Abgrat هو نظام ذكاء اصطناعي طبي يهدف إلى:",
          list: [
            "دعم الفهم الصحي",
            "تقديم تحليل معلومات طبية",
            "مساعدة المستخدم في اتخاذ قرارات صحية واعية"
          ],
          note: "❗ لا يُعد التطبيق بديلاً عن الطبيب أو التشخيص الطبي المباشر."
        },
        {
          id: 3,
          title: "3. المعلومات التي يتم جمعها",
          subsections: [
            {
              title: "أ. بيانات غير تعريفية (Non-Personal Data)",
              list: [
                "نوع الجهاز",
                "نظام التشغيل",
                "لغة الجهاز",
                "بيانات تقنية لتحسين الأداء"
              ]
            },
            {
              title: "ب. بيانات صحية يدخلها المستخدم طوعًا",
              list: [
                "أعراض",
                "معلومات عامة عن الحالة الصحية",
                "بيانات متعلقة بالحمل أو التحاليل (إن وُجدت)"
              ]
            }
          ],
          note: "⚠️ يتم إدخال هذه البيانات بمحض إرادة المستخدم وتُستخدم فقط لغرض التحليل داخل التطبيق."
        },
        {
          id: 4,
          title: "4. كيفية استخدام البيانات",
          list: [
            "تشغيل خدمات الذكاء الاصطناعي الطبي",
            "تحليل الحالات الصحية بشكل إرشادي",
            "تحسين جودة ودقة النظام",
            "تطوير النماذج الذكية داخل Abgrat"
          ],
          note: "ولا يتم استخدام البيانات لأي أغراض إعلانية أو تجارية."
        },
        {
          id: 5,
          title: "5. تخزين وحماية البيانات",
          list: [
            "يتم التعامل مع البيانات وفق أعلى معايير الأمان التقنية",
            "في حال التشغيل المحلي، تبقى البيانات على جهاز المستخدم",
            "في حال استخدام خدمات سحابية، يتم تشفير البيانات أثناء النقل والتخزين"
          ]
        },
        {
          id: 6,
          title: "6. مشاركة البيانات",
          content: "لا يبيع Abgrat ولا يشارك البيانات إلا في الحالات التالية:",
          list: [
            "وجود التزام قانوني رسمي",
            "حماية أمن النظام أو المستخدم",
            "موافقة صريحة من المستخدم"
          ]
        },
        {
          id: 7,
          title: "7. الامتثال والمعايير",
          list: [
            "GDPR",
            "HIPAA (عند التطبيق)",
            "أخلاقيات الذكاء الاصطناعي الطبي"
          ]
        },
        {
          id: 8,
          title: "8. الذكاء الاصطناعي والمسؤولية",
          list: [
            "التحليلات المقدمة دعم معرفي فقط",
            "لا تُعد تشخيصًا طبيًا نهائيًا",
            "يجب استشارة طبيب مختص قبل أي قرار علاجي"
          ]
        },
        {
          id: 9,
          title: "9. خصوصية الأطفال",
          content: "لا يستهدف التطبيق جمع بيانات من الأطفال دون سن 18 عامًا دون إشراف ولي الأمر."
        },
        {
          id: 10,
          title: "10. التعديلات على السياسة",
          content: "قد يتم تحديث سياسة الخصوصية دوريًا، وسيتم إشعار المستخدم عند أي تعديل جوهري."
        },
        {
          id: 11,
          title: "11. التواصل",
          content: "📧 privacy@abgrat.com",
          email: "privacy@abgrat.com"
        }
      ]
    },
    en: {
      title: "🔒 Privacy Policy",
      subtitle: "Abgrat – Medical Intelligence Platform",
      sections: [
        {
          id: 1,
          title: "1. Introduction",
          content: "At Abgrat, we place the highest priority on user privacy, especially when handling medical or health-related information. This Privacy Policy explains how data is collected, used, protected, and shared when using the application or any of its services."
        },
        {
          id: 2,
          title: "2. Nature of the Platform",
          content: "Abgrat is an AI-powered medical intelligence system designed to:",
          list: [
            "Support health awareness",
            "Provide medical insights",
            "Assist users in making informed health decisions"
          ],
          note: "❗ It does not replace professional medical advice or diagnosis."
        },
        {
          id: 3,
          title: "3. Information We Collect",
          subsections: [
            {
              title: "a. Non-Personal Data",
              list: [
                "Device type",
                "Operating system",
                "Device language",
                "Technical performance data"
              ]
            },
            {
              title: "b. User-Provided Health Data",
              list: [
                "Symptoms",
                "General health information",
                "Pregnancy or lab-related inputs (if provided)"
              ]
            }
          ],
          note: "⚠️ All health data is voluntarily provided and used solely for in-app analysis."
        },
        {
          id: 4,
          title: "4. How We Use Information",
          list: [
            "Operate medical AI services",
            "Analyze health cases for guidance",
            "Improve system accuracy and performance",
            "Develop intelligent models within Abgrat"
          ],
          note: "No data is used for advertising or commercial purposes."
        },
        {
          id: 5,
          title: "5. Data Storage & Protection",
          list: [
            "Data is handled using top technical security standards",
            "Local mode: data stays on the user's device",
            "Cloud services: data encrypted during transit and storage"
          ]
        },
        {
          id: 6,
          title: "6. Data Sharing",
          content: "Abgrat does not sell or share data except in the following cases:",
          list: [
            "Legal obligations",
            "System or user security protection",
            "Explicit user consent"
          ]
        },
        {
          id: 7,
          title: "7. Compliance & Standards",
          list: [
            "GDPR",
            "HIPAA (where applicable)",
            "Medical AI ethical standards"
          ]
        },
        {
          id: 8,
          title: "8. AI Disclaimer",
          list: [
            "Outputs are informational and supportive only",
            "Not a final medical diagnosis",
            "Consult a licensed physician before any treatment decisions"
          ]
        },
        {
          id: 9,
          title: "9. Children's Privacy",
          content: "No data is intentionally collected from children under 18 without parental supervision."
        },
        {
          id: 10,
          title: "10. Policy Updates",
          content: "This policy may be updated periodically. Significant changes will be communicated to users."
        },
        {
          id: 11,
          title: "11. Contact",
          content: "📧 privacy@abgrat.com",
          email: "privacy@abgrat.com"
        }
      ]
    }
  };

  const langContent = content[language];

  return (
    <>
      <h1>{langContent.title}</h1>
      <p><strong>{langContent.subtitle}</strong></p>

      {langContent.sections.map((section) => (
        <div key={section.id} className="section">
          <h2>{section.title}</h2>
          
          {section.content && <p>{section.content}</p>}
          
          {section.list && (
            <ul>
              {section.list.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          )}
          
          {section.subsections && section.subsections.map((subsection, subIndex) => (
            <div key={subIndex}>
              <p><strong>{subsection.title}</strong></p>
              <ul>
                {subsection.list.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
          
          {section.note && <p>{section.note}</p>}
          
          {section.email && (
            <p>📧 <span className="email">{section.email}</span></p>
          )}
        </div>
      ))}
    </>
  );
};

export default PrivacyPolicyContent;