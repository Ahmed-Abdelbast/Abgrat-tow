import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Link } from 'react-router-dom';

const Footer = () => {
  const { currentLang } = useLanguage();

  return (
    <footer role="contentinfo">
      <div className="footer-container">
        <div className="footer-mission">
          <p className="mission-statement">
            <i className="fas fa-layer-group"></i>
            <span id="missionStatement">
              {currentLang === 'ar' 
                ? 'منصة الذكاء الطبي الهجين' 
                : 'Hybrid Medical Intelligence Platform'
              }
            </span>
          </p>
          <p className="mission-description" id="missionDescription">
            {currentLang === 'ar'
              ? 'يجمع أبقراط بين المنطق الطبي الحتمي والاستدلال الذكي التكيفي لدعم المتخصصين في الرعاية الصحية في اتخاذ القرارات السريرية. صُممت بنيتنا للثقة والشفافية والملاءمة السريرية.'
              : 'Abgrat combines deterministic medical logic with adaptive AI reasoning to support healthcare professionals in clinical decision making. Our architecture is designed for trust, transparency, and clinical relevance.'
            }
          </p>
        </div>

        <div className="footer-sections">
          <div className="footer-section">
            <h4 id="product">
              {currentLang === 'ar' ? 'المنتج' : 'Product'}
            </h4>
            <ul>
              <li>
                <Link to="/how-it-works" id="itwork">
                  {currentLang === 'ar' ? 'آلية العمل' : 'How It Works'}
                </Link>
              </li>
              <li>
                <Link to="/security" id="secur">
                  {currentLang === 'ar' ? 'الأمان' : 'Security'}
                </Link>
              </li>
              <li>
                <Link to="/documentation" id="docs">
                  {currentLang === 'ar' ? 'التوثيق' : 'Documentation'}
                </Link>
              </li>
              <li>
                <Link to="/api-access" id="apiacss">
                  {currentLang === 'ar' ? 'واجهة API' : 'API Access'}
                </Link>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 id="comp">
              {currentLang === 'ar' ? 'الشركة' : 'Company'}
            </h4>
            <ul>
              <li>
                <Link to="/about" id="abou">
                  {currentLang === 'ar' ? 'من نحن' : 'About'}
                </Link>
              </li>
              <li>
                <a href="https://investors.example.com" target="_blank" rel="noopener noreferrer" id="inve">
                  {currentLang === 'ar' ? 'المستثمرون' : 'Investors'}
                </a>
              </li>
              <li>
                <Link to="/careers" id="carer">
                  {currentLang === 'ar' ? 'الوظائف' : 'Careers'}
                </Link>
              </li>
              <li>
                <Link to="/contact" id="cont">
                  {currentLang === 'ar' ? 'تواصل معنا' : 'Contact'}
                </Link>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 id="reso">
              {currentLang === 'ar' ? 'المصادر' : 'Resources'}
            </h4>
            <ul>
              <li>
                <Link to="/blog" id="belo">
                  {currentLang === 'ar' ? 'المدونة' : 'Blog'}
                </Link>
              </li>
              <li>
                <Link to="/research" id="resear">
                  {currentLang === 'ar' ? 'الأبحاث' : 'Research'}
                </Link>
              </li>
              <li>
                <Link to="/case-studies" id="cas">
                  {currentLang === 'ar' ? 'دراسات حالة' : 'Case Studies'}
                </Link>
              </li>
              <li>
                <Link to="/support" id="supp">
                  {currentLang === 'ar' ? 'الدعم' : 'Support'}
                </Link>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 id="read">
              {currentLang === 'ar' ? 'الامتثال' : 'Readiness'}
            </h4>
            <ul>
              <li>
                <Link to="/compliance/hipaa" id="hip">
                  {currentLang === 'ar' ? 'HIPAA' : 'HIPAA Compliance'}
                </Link>
              </li>
              <li>
                <Link to="/compliance/gdpr" id="gdr">
                  {currentLang === 'ar' ? 'GDPR' : 'GDPR Information'}
                </Link>
              </li>
              <li>
                <Link to="/compliance/security" id="secd">
                  {currentLang === 'ar' ? 'الأمان' : 'Security Details'}
                </Link>
              </li>
              <li>
                <Link to="/certifications" id="core">
                  {currentLang === 'ar' ? 'الشهادات' : 'Compliance & Readiness'}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-copyright" id="foot-abo">
            {currentLang === 'ar'
              ? '© 2026 Abgrat. ذكاء طبي بمعايير سريرية.'
              : '© 2026 Abgrat. Clinical-grade medical intelligence.'
            }
          </div>
          <div className="footer-legal">
            <Link to="/privacy-policy" id="pri">
              {currentLang === 'ar' ? 'سياسة الخصوصية' : 'Privacy Policy'}
            </Link>
            <Link to="/terms" id="ter">
              {currentLang === 'ar' ? 'الشروط' : 'Terms of Service'}
            </Link>
            <Link to="/cookie-policy" id="coo">
              {currentLang === 'ar' ? 'ملفات الارتباط' : 'Cookie Policy'}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;