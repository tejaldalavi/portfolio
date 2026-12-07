import { motion } from 'framer-motion'
import { Briefcase } from 'lucide-react'
import { experienceData } from '../../data/portfolioData'
import './Experience.css'

function Experience() {
  return (
    <section id="experience" className="experience">
      <div className="container">
        <motion.span
          className="section-tag"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Experience
        </motion.span>

        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          Professional Experience
        </motion.h2>

        <div className="experience__timeline">
          {experienceData.map((exp, idx) => (
            <motion.div
              className="experience__item"
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
            >
              <div className="experience__icon">
                <Briefcase size={18} />
              </div>
              <div className="experience__content">
                <div className="experience__header">
                  <h3>{exp.role}</h3>
                  <span className="experience__duration">{exp.duration}</span>
                </div>
                <p className="experience__company">{exp.company}</p>
                <ul className="experience__points">
                  {exp.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
