import React, { useEffect, useState } from 'react'
import { LanguageProvider } from '../context/LanguageContext'
import { AccessibilityProvider } from '../context/AccessibilityContext'
import AccessibilityBar from '../components/AccessibilityBar'
import BackgroundAnimation from '../components/BackgroundAnimation'
import Header from '../components/Header'
import Hero from '../components/Hero'
import HowAbgratThinks from '../components/HowAbgratThinks'
import HybridStack from '../components/HybridStack'
import ExplainableAI from '../components/ExplainableAI'
import Footer from '../components/Footer'
import AccessRequestModal from '../components/AccessRequestModal'
import AboutFooter from '../components/AboutFooter'

export default function HomePage() {
     
  return (
    <>
    
    <LanguageProvider>
      <AccessibilityProvider>
        <div className="App">
          <a href="#main-content" className="skip-to-content">
            Skip to Content
          </a>
          <AccessibilityBar />
          <BackgroundAnimation />
          <Header />
          <main id="main-content">
            <Hero />
            <HowAbgratThinks />
            <HybridStack />
            <ExplainableAI />
          </main>
          <AboutFooter  />
          <AccessRequestModal />
        </div>
      </AccessibilityProvider>
    </LanguageProvider>
    
    
    
    </>
  )
}
