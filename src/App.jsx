import React from 'react';
// import { LanguageProvider } from './context/LanguageContext';
// import { AccessibilityProvider } from './context/AccessibilityContext';
// import AccessibilityBar from './components/AccessibilityBar';
// import BackgroundAnimation from './components/BackgroundAnimation';
// import Header from './components/Header';
// import Hero from './components/Hero';
// import HowAbgratThinks from './components/HowAbgratThinks';
// import HybridStack from './components/HybridStack';
// import ExplainableAI from './components/ExplainableAI';
// import Footer from './components/Footer';
// import AccessRequestModal from './components/AccessRequestModal';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import './styles/App.css';
import ApiPage from './pages/ApiPage';
import CareersPage from './pages/CareersPage';
import CertificationsPage from './pages/CertificationsPage';
import ContactPage from './pages/ContactPage';
import CookiePolicyPage from './pages/CookiePolicyPage';
import DocumentationPage from './pages/DocumentationPage';
import GdprPage from './pages/GdprPage';
import HipaaPage from './pages/HipaaPage';
import HowItWorksPage from './pages/HowItWorksPage';
import InsightsPage from './pages/InsightsPage';
import InvestorsPage from './pages/InvestorsPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import SecurityCompliancePage from './pages/SecurityCompliancePage';
import SecurityPage from './pages/SecurityPage';
import SupportPage from './pages/SupportPage';

function App() {
  return (
        <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/api" element={<ApiPage />} />
        <Route path="/careers" element={<CareersPage />} />
        <Route path="/certifications" element={<CertificationsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/cookie-policy" element={<CookiePolicyPage />} /> 
        <Route path="/documentation" element={<DocumentationPage />} />
        <Route path="/gdpr-information" element={<GdprPage />} />
        <Route path="/hipaa-compliance" element={<HipaaPage />} />
        <Route path="/how-it-work" element={<HowItWorksPage />} />
        <Route path="/insights" element={<InsightsPage />} />
         <Route path="/investors" element={<InvestorsPage />} />
         <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
         <Route path="/security-compliance" element={<SecurityCompliancePage />} />
         <Route path="/security" element={<SecurityPage />} />
         <Route path="/support" element={<SupportPage />} />
      </Routes>
    </Router>

  );
}

export default App;