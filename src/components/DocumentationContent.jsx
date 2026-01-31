import React from 'react';
import { Link } from 'react-router-dom';

const DocumentationContent = ({ language }) => {
  const content = {
    en: {
      title: "Technical Documentation",
      subtitle: "Engineering & Clinical Resources",
      overview: {
        title: "System Architecture Overview",
        description: "Comprehensive documentation of Abgrat's core architecture, including the reasoning engine, data pipeline, and integration layers."
      },
      docs: [
        {
          id: 1,
          icon: "fa-solid fa-brain",
          title: "Reasoning Engine Design",
          status: "Available",
          description: "Technical deep-dive into the multi-step inference system, temporal modeling, and explainability mechanisms."
        },
        {
          id: 2,
          icon: "fa-solid fa-shield-halved",
          title: "Data Handling & Privacy",
          status: "Available",
          description: "Detailed specifications for data processing, encryption, retention policies, and compliance implementation."
        },
        {
          id: 3,
          icon: "fa-solid fa-code",
          title: "API Usage Principles",
          status: "Available",
          description: "Guidelines for integrating with the Abgrat API, including authentication, request formats, and response handling."
        },
        {
          id: 4,
          icon: "fa-solid fa-plug",
          title: "Integration Guidelines",
          status: "Available",
          description: "Best practices for integrating Abgrat into clinical workflows, EHR systems, and research environments."
        }
      ],
      cta: {
        title: "Institutional Access Required",
        description: "Full technical documentation is available to verified institutions. Request access to receive credentials for the documentation portal.",
        buttonText: "Request Institutional Documentation Access",
        buttonLink: "/contact"
      }
    },
    ar: {
      title: "التوثيق الفني",
      subtitle: "الموارد الهندسية والسريرية",
      overview: {
        title: "نظرة عامة على بنية النظام",
        description: "توثيق شامل للبنية الأساسية لمنصة Abgrat، بما في ذلك محرك التحليل، خطوط معالجة البيانات، وطبقات التكامل."
      },
      docs: [
        {
          id: 1,
          icon: "fa-solid fa-brain",
          title: "تصميم محرك التحليل",
          status: "متاح",
          description: "تحليل تقني مفصل لنظام الاستنتاج متعدد الخطوات، النمذجة الزمنية، وآليات الشرح."
        },
        {
          id: 2,
          icon: "fa-solid fa-shield-halved",
          title: "معالجة البيانات والخصوصية",
          status: "متاح",
          description: "مواصفات مفصلة لمعالجة البيانات، التشفير، سياسات الاحتفاظ، وتنفيذ الامتثال."
        },
        {
          id: 3,
          icon: "fa-solid fa-code",
          title: "مبادئ استخدام API",
          status: "متاح",
          description: "إرشادات لدمج واجهة Abgrat API، بما في ذلك المصادقة، صيغ الطلب، ومعالجة الاستجابة."
        },
        {
          id: 4,
          icon: "fa-solid fa-plug",
          title: "إرشادات التكامل",
          status: "متاح",
          description: "أفضل الممارسات لدمج Abgrat في سير العمل السريري، أنظمة EHR، وبيئات البحث."
        }
      ],
      cta: {
        title: "يتطلب الوصول المؤسسي",
        description: "التوثيق الفني الكامل متاح للمؤسسات المعتمدة. اطلب الوصول للحصول على بيانات الاعتماد لمنصة التوثيق.",
        buttonText: "طلب الوصول المؤسسي للتوثيق",
        buttonLink: "/contact"
      }
    }
  };

  const langContent = content[language];

  return (
    <>
      <h1>{langContent.title}</h1>
      <p className="subtitle">{langContent.subtitle}</p>
      
      <div className="card">
        <div className="section">
          <h2>{langContent.overview.title}</h2>
          <p>{langContent.overview.description}</p>
        </div>
        
        <div className="docs">
          {langContent.docs.map((doc) => (
            <div key={doc.id} className="doc-item">
              <div className="doc-header">
                <span className="doc-title">
                  <i className={doc.icon}></i>
                  {doc.title}
                </span>
                <span className="status">{doc.status}</span>
              </div>
              <p>{doc.description}</p>
            </div>
          ))}
        </div>
        
        <div className="cta">
          <h3>{langContent.cta.title}</h3>
          <p>{langContent.cta.description}</p>
          <Link to={langContent.cta.buttonLink} className="cta-button">
            {langContent.cta.buttonText}
          </Link>
        </div>
      </div>
    </>
  );
};

export default DocumentationContent;