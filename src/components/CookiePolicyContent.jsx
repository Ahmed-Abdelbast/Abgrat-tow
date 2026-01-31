import React from 'react';

const CookiePolicyContent = ({ language }) => {
  const content = {
    ar: {
      title: "🍪 سياسة ملفات تعريف الارتباط – Cookie Policy",
      subtitle: "Abgrat – منصة الذكاء الطبي",
      sections: [
        {
          title: "1. ما هي ملفات تعريف الارتباط (Cookies)؟",
          content: "ملفات تعريف الارتباط هي ملفات نصية صغيرة يتم تخزينها على جهازك عند زيارة موقع أو استخدام تطبيق ويب، وتُستخدم لتحسين الأداء، تعزيز الأمان، وفهم كيفية استخدام المنصة."
        },
        {
          title: "2. استخدام Abgrat لملفات تعريف الارتباط",
          list: [
            "تشغيل المنصة بشكل صحيح",
            "الحفاظ على استقرار الجلسة",
            "تحسين تجربة المستخدم",
            "تحليل الأداء واكتشاف الأعطال"
          ],
          note: "❗ لا نستخدم ملفات تعريف الارتباط لأغراض إعلانية أو تتبع تجاري."
        },
        {
          title: "3. أنواع ملفات تعريف الارتباط المستخدمة",
          subsections: [
            {
              title: "أ. ملفات ضرورية (Essential Cookies)",
              list: [
                "مطلوبة لتشغيل المنصة",
                "لا يمكن تعطيلها",
                "تشمل: إدارة الجلسات، الأمان، التحقق من الاستخدام الطبيعي"
              ]
            },
            {
              title: "ب. ملفات تحليلية (Analytics Cookies – إن وُجدت)",
              list: [
                "فهم تفاعل المستخدمين مع المنصة",
                "تكون مجهولة الهوية",
                "تُستخدم فقط لتحسين الأداء"
              ]
            }
          ]
        },
        {
          title: "4. ملفات تعريف الارتباط والبيانات الصحية",
          list: [
            "لا يتم تخزين أي بيانات صحية أو أعراض داخل ملفات تعريف الارتباط",
            "لا تحتوي الكوكيز على معلومات طبية أو تعريفية شخصية",
            "البيانات الصحية تبقى منفصلة وتخضع لسياسة الخصوصية"
          ]
        },
        {
          title: "5. إدارة ملفات تعريف الارتباط",
          list: [
            "التحكم أو حذف ملفات تعريف الارتباط من خلال إعدادات المتصفح",
            "تعطيل بعض الملفات غير الضرورية دون التأثير على الوظائف الأساسية"
          ],
          note: "⚠️ تعطيل الملفات الأساسية قد يؤدي إلى عدم عمل بعض الميزات بشكل صحيح."
        },
        {
          title: "6. ملفات تعريف الارتباط الخاصة بأطراف خارجية",
          content: "قد يستخدم Abgrat خدمات تقنية موثوقة تعتمد على ملفات تعريف ارتباط ضرورية فقط، دون أي تتبع إعلاني."
        },
        {
          title: "7. التحديثات",
          content: "قد نقوم بتحديث سياسة ملفات تعريف الارتباط من وقت لآخر. سيتم نشر أي تعديل على هذه الصفحة."
        },
        {
          title: "8. التواصل",
          content: "📧 privacy@abgrat.com",
          email: "privacy@abgrat.com"
        }
      ]
    },
    en: {
      title: "🍪 Cookie Policy",
      subtitle: "Abgrat – Medical Intelligence Platform",
      sections: [
        {
          title: "1. What Are Cookies?",
          content: "Cookies are small text files stored on your device when you access a website or web-based application. They help improve functionality, security, and user experience."
        },
        {
          title: "2. How Abgrat Uses Cookies",
          list: [
            "Core platform functionality",
            "Session management",
            "Security and stability",
            "Technical performance analysis"
          ],
          note: "❗ We do not use cookies for advertising or commercial tracking purposes."
        },
        {
          title: "3. Types of Cookies Used",
          subsections: [
            {
              title: "a. Essential Cookies",
              list: [
                "Required for the platform to function properly",
                "Cannot be disabled",
                "Include: session handling, security features, abuse prevention"
              ]
            },
            {
              title: "b. Analytics Cookies (If Applicable)",
              list: [
                "Used to understand platform usage",
                "Fully anonymized",
                "Intended solely to improve system performance"
              ]
            }
          ]
        },
        {
          title: "4. Cookies and Health Data",
          list: [
            "No medical or health-related data is stored in cookies",
            "Cookies do not contain personally identifiable health information",
            "Health data is handled separately under the Privacy Policy"
          ]
        },
        {
          title: "5. Managing Cookies",
          list: [
            "Control or delete cookies via your browser settings",
            "Disable non-essential cookies without affecting core functionality"
          ],
          note: "⚠️ Disabling essential cookies may limit certain features."
        },
        {
          title: "6. Third-Party Cookies",
          content: "Abgrat may rely on trusted infrastructure or security services that use only essential cookies, without advertising or behavioral tracking."
        },
        {
          title: "7. Policy Updates",
          content: "This Cookie Policy may be updated periodically. Any changes will be posted on this page."
        },
        {
          title: "8. Contact",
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

      {langContent.sections.map((section, index) => (
        <div key={index} className="section">
          <h2>{section.title}</h2>
          {section.content && <p>{section.content}</p>}
          {section.list && (
            <ul>
              {section.list.map((item, idx) => (
                <li key={idx}>{item}</li>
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

export default CookiePolicyContent;