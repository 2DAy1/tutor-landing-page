import { motion } from 'framer-motion'

const About = ({ t }) => {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 text-center">
            {t.title}
          </h2>
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed text-center">
            {t.text}
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default About

