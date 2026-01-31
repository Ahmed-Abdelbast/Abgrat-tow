import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../styles/SupportPage.css'; // سننشئ ملف CSS منفصل
import { Link } from 'react-router-dom';
// import Footer from './../components/Footer';

const SupportPage = () => {
    const [currentLang, setCurrentLang] = useState('en');
     
       useEffect(() => {
         // تحميل اللغة المحفوظة
         const savedLang = localStorage.getItem('siteLang') || 'en';
         setCurrentLang(savedLang);
         applyLanguage(savedLang);
       }, []);
     
       const applyLanguage = (lang) => {
         document.documentElement.lang = lang;
         document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
         
         // تحديث اتجاه الهيدر
         const header = document.querySelector('.careers-header');
         if (header) {
           header.style.flexDirection = lang === 'ar' ? 'row-reverse' : 'row';
         }
       };
     
       const toggleLanguage = () => {
         const newLang = currentLang === 'ar' ? 'en' : 'ar';
         setCurrentLang(newLang);
         localStorage.setItem('siteLang', newLang);
         applyLanguage(newLang);
       };

  const supportData = {
    ar: {
      title: 'الدعم',
      subtitle: 'دعم احترافي للأنظمة الذكية السريرية.',
      sections: [
        {
          title: 'الوصول والتسجيل',
          description: 'الاستفسارات حول الوصول المؤسسي، إعداد الحساب، وبدء استخدام Abgrat.',
          email: 'access@abgrat.com'
        },
        {
          title: 'API والتكامل',
          description: 'الدعم الفني لتكامل API، وحل المشاكل، وإرشادات التنفيذ.',
          email: 'api@abgrat.com'
        },
        {
          title: 'استفسارات الأمان',
          description: 'الاستفسارات حول بنية الأمان، الامتثال، وممارسات التعامل مع البيانات.',
          email: 'security@abgrat.com'
        }
      ],
      responseTitle: 'أوقات الاستجابة',
      responseTable: {
        headers: ['الأولوية', 'وقت الاستجابة', 'الوصف'],
        rows: [
          ['حرج', '< ساعتين', 'تعطل النظام، مشاكل تكامل البيانات'],
          ['عالية', '< 4 ساعات', 'تأثر وظيفة رئيسية'],
          ['عادية', '< يوم عمل', 'أسئلة عامة، مشاكل بسيطة'],
          ['منخفضة', '< يومي عمل', 'طلبات ميزات، ملاحظات']
        ]
      }
    },
    en: {
      title: 'Support',
      subtitle: 'Enterprise-grade support for clinical intelligence systems.',
      sections: [
        {
          title: 'Access & Onboarding',
          description: 'Questions about institutional access, account setup, and getting started with Abgrat.',
          email: 'access@abgrat.com'
        },
        {
          title: 'API & Integration',
          description: 'Technical support for API integration, troubleshooting, and implementation guidance.',
          email: 'api@abgrat.com'
        },
        {
          title: 'Security Questions',
          description: 'Inquiries about security architecture, compliance, and data handling practices.',
          email: 'security@abgrat.com'
        }
      ],
      responseTitle: 'Response Times',
      responseTable: {
        headers: ['Priority', 'Response Time', 'Description'],
        rows: [
          ['Critical', '< 2 hours', 'System down, data integrity issues'],
          ['High', '< 4 hours', 'Major functionality impaired'],
          ['Normal', '< 1 business day', 'General questions, minor issues'],
          ['Low', '< 2 business days', 'Feature requests, feedback']
        ]
      }
    }
  };

  const data = supportData[currentLang];

  return (
    <div className="support-page">
      <button className="lang-switch" onClick={toggleLanguage}>🌐 {currentLang === 'ar' ? 'EN' : 'AR'}</button>
        <button 
        className="lang-switch" 
        onClick={toggleLanguage}
        aria-label={currentLang === 'ar' ? 'تبديل اللغة' : 'Switch language'}
      >
        🌐 {currentLang === 'ar' ? 'AR / EN' : 'EN / AR'}
      </button>
      
      <header className="careers-header">
        <Link to="/" className="logo">
          Abgrat
        </Link>
      </header>
      
      <main className="page">
        <h1>{data.title}</h1>
        <p className="subtitle">{data.subtitle}</p>

        <div className="card">
          <div className="support-sections">
            {data.sections.map((section, index) => (
              <div key={index} className="support-item">
                <h3>{section.title}</h3>
                <p>{section.description}</p>
                <a href={`mailto:${section.email}`} className="email">{section.email}</a>
              </div>
            ))}
          </div>

          <div className="response">
            <h2>{data.responseTitle}</h2>
            <table>
              <thead>
                <tr>
                  {data.responseTable.headers.map((header, idx) => (
                    <th key={idx}>{header}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.responseTable.rows.map((row, idx) => (
                  <tr key={idx}>
                    {row.map((cell, cellIdx) => (
                      <td key={cellIdx}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <Footer currentLang={currentLang} />
    </div>
  );
};

export default SupportPage;