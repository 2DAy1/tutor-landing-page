import { motion } from 'framer-motion'

const CONTACT_INFO = {
  telegram: 'https://t.me/dan_dolynsky',
  viber: 'viber://chat?number=%2B380676324000',
  phone: 'tel:+380676324000',
}

const CTA = ({ t }) => {
  return (
    <section id="contact" className="py-20 px-4 bg-gradient-to-r from-blue-600 to-blue-700">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-10 leading-tight"
        >
          {t.title}
        </motion.h2>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <motion.a
            href={CONTACT_INFO.telegram}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-primary-600 font-semibold py-4 px-8 rounded-full shadow-lg hover:shadow-xl transition-shadow duration-200 flex items-center justify-center gap-2"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
            </svg>
            {t.telegram}
          </motion.a>
          
          <motion.a
            href={CONTACT_INFO.viber}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-primary-600 font-semibold py-4 px-8 rounded-full shadow-lg hover:shadow-xl transition-shadow duration-200 flex items-center justify-center gap-2"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M13.072 0c-.89 0-1.619.73-1.619 1.619v.928H7.619A7.619 7.619 0 0 0 0 10.166v3.236c0 .89.73 1.619 1.619 1.619h.928v2.78c0 .89.73 1.619 1.619 1.619h.928c.89 0 1.619-.73 1.619-1.619v-2.78h2.78c.89 0 1.619-.73 1.619-1.619v-3.236c0-.89-.73-1.619-1.619-1.619h-2.78V1.619c0-.89-.73-1.619-1.619-1.619h-.928zm5.333 0c-.89 0-1.619.73-1.619 1.619v.928h-2.78c-.89 0-1.619.73-1.619 1.619v3.236c0 .89.73 1.619 1.619 1.619h2.78v2.78c0 .89.73 1.619 1.619 1.619h.928c.89 0 1.619-.73 1.619-1.619v-2.78h2.78c.89 0 1.619-.73 1.619-1.619V1.619C24.143.73 23.413 0 22.523 0h-.928z"/>
            </svg>
            {t.viber}
          </motion.a>
          
          <motion.a
            href={CONTACT_INFO.phone}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-primary-600 font-semibold py-4 px-8 rounded-full shadow-lg hover:shadow-xl transition-shadow duration-200 flex items-center justify-center gap-2"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            {t.phone}
          </motion.a>
        </div>
      </div>
    </section>
  )
}

export default CTA

