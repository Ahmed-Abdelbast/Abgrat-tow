import React from 'react';
import { Link } from 'react-router-dom';

const Footer = ({ currentLang }) => {
  const footerContent = {
    en: {
      missionStatement: "Clinical Reasoning & Medical Intelligence",
      missionDescription: "Abgrat combines deterministic medical logic with adaptive AI reasoning to support healthcare professionals in clinical decision making.",
      sections: {
        product: "Product",
        company: "Company",
        resources: "Resources",
        compliance: "Compliance"
      },
      links: {
        product: [
          { text: "How It Works", href: "/how-it-work" },
          { text: "Security", href: "/security" },
          { text: "Documentation", href: "/documentation" },
          { text: "API Access", href: "/api" }
        ],
        company: [
          { text: "About", href: "/about" },
          { text: "Investors", href: "/investors" },
          { text: "Careers", href: "/careers" },
          { text: "Contact", href: "/contact" }
        ],
        resources: [
          { text: "Blog", href: "#" },
          { text: "Research", href: "#" },
          { text: "Case Studies", href: "#" },
          { text: "Support", href: "/support" }
        ],
        compliance: [
          { text: "HIPAA", href: "/hipaa-compliance" },
          { text: "GDPR", href: "/gdpr-information" },
          { text: "Security", href: "/security-compliance" },
          { text: "Certifications", href: "/certifications" }
        ]
      },
      copyright: "© 2026 Abgrat. Clinical-grade medical intelligence.",
      legal: [
        { text: "Privacy Policy", href: "/privacy-policy" },
        { text: "Terms", href: "#" },
        { text: "Cookies", href: "/cookie-policy" }
      ]
    },
    ar: {
      missionStatement: "التحليل السريري والذكاء الطبي",
      missionDescription: "تجمع Abgrat بين المنطق الطبي الحتمي والذكاء الاصطناعي التحليلي لدعم الأطباء في اتخاذ القرارات السريرية بثقة وشفافية.",
      sections: {
        product: "المنتج",
        company: "الشركة",
        resources: "المصادر",
        compliance: "الامتثال"
      },
      links: {
        product: [
          { text: "آلية العمل", href: "/how-it-work" },
          { text: "الأمان", href: "/security" },
          { text: "التوثيق", href: "/documentation" },
          { text: "واجهة API", href: "/api" }
        ],
        company: [
          { text: "من نحن", href: "/about" },
          { text: "المستثمرون", href: "/investors" },
          { text: "الوظائف", href: "/careers" },
          { text: "تواصل معنا", href: "/contact" }
        ],
        resources: [
          { text: "المدونة", href: "#" },
          { text: "الأبحاث", href: "#" },
          { text: "دراسات حالة", href: "#" },
          { text: "الدعم", href: "/support" }
        ],
        compliance: [
          { text: "HIPAA", href: "/hipaa-compliance" },
          { text: "GDPR", href: "/gdpr-information" },
          { text: "الأمان", href: "/security-compliance" },
          { text: "الشهادات", href: "/certifications" }
        ]
      },
      copyright: "© 2026 Abgrat. ذكاء طبي بمعايير سريرية.",
      legal: [
        { text: "سياسة الخصوصية", href: "/privacy-policy" },
        { text: "الشروط", href: "#" },
        { text: "ملفات الارتباط", href: "/cookie-policy" }
      ]
    }
  };

  const content = footerContent[currentLang];

  return (
    <footer role="contentinfo" className="footer">
      <div className="footer-container">
        <div className="footer-mission">
          <p className="mission-statement">
            <i className="fas fa-layer-group"></i>
            {content?.missionStatement}
          </p>
          <p className="mission-description">
            {content?.missionDescription}
          </p>
        </div>

        <div className="footer-sections">
          <div className="footer-section">
            <h4>{content?.sections?.product}</h4>
            <ul>
              {content?.links?.product.map((link, index) => (
                <li key={index}>
                  <Link to={link.href}>{link.text}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-section">
            <h4>{content?.sections?.company}</h4>
            <ul>
              {content?.links?.company.map((link, index) => (
                <li key={index}>
                  <Link to={link.href}>{link.text}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-section">
            <h4>{content?.sections?.resources}</h4>
            <ul>
              {content?.links?.resources.map((link, index) => (
                <li key={index}>
                  <Link to={link.href}>{link.text}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-section">
            <h4>{content?.sections?.compliance}</h4>
            <ul>
              {content?.links?.compliance.map((link, index) => (
                <li key={index}>
                  <Link to={link.href}>{link.text}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div>{content?.copyright}</div>
          <div className="footer-legal">
            {content?.legal.map((link, index) => (
              <Link key={index} to={link.href}>{link.text}</Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;