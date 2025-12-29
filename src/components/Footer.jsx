import { motion } from 'framer-motion'
import { useLanguage } from '../contexts/LanguageContext'

const Footer = ({ t }) => {
  const { language, toggleLanguage } = useLanguage()

  return (
    <footer className="bg-gray-900 text-white py-8 px-4">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center">
        <p className="text-gray-400 mb-4 md:mb-0">{t.copyright}</p>
        
        <button
          onClick={toggleLanguage}
          className="bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg transition-colors duration-200 flex items-center gap-2"
        >
          <span>{language === 'uk' ? '🇺🇦' : '🇬🇧'}</span>
          <span>{language === 'uk' ? 'EN' : 'UK'}</span>
        </button>
      </div>
    </footer>
  )
}

export default Footer

