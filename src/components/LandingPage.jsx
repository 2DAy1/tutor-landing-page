import { motion } from 'framer-motion'
import { useLanguage } from '../contexts/LanguageContext'
import { translations } from '../translations'
import Hero from './Hero'
import About from './About'
import Services from './Services'
import Benefits from './Benefits'
import CTA from './CTA'
import Footer from './Footer'

const LandingPage = () => {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <Hero t={t.hero} />
      <About t={t.about} />
      <Services t={t.services} />
      <Benefits t={t.benefits} />
      <CTA t={t.cta} />
      <Footer t={t.footer} />
    </div>
  )
}

export default LandingPage

