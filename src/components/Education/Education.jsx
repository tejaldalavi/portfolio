import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { educationData } from '../../data/portfolioData'
import './Education.css'

function Education() {
  return (
    <section id="education" className="education">
      <div className="container">
        <motion.span
          className="section-tag"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Education
        </motion.span>

        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          Academic Background
        </motion.h2>

        <div className="education__grid">
          {educationData.map((edu, idx) => (
            <motion.div
              className="education__card"
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
            >
              <div className="education__icon">
                <GraduationCap size={24} />
              </div>
              <div>
                <div className="education__header">
                  <h3>{edu.degree}</h3>
                  <span className="education__duration">{edu.duration}</span>
                </div>
                <p className="education__institution">{edu.institution}</p>
                <p className="education__detail">{edu.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education
