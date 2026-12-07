import { motion } from 'framer-motion'
import { Code2, Shield, Brain } from 'lucide-react'
import { aboutMe } from '../../data/portfolioData'
import './About.css'

const icons = [Code2, Shield, Brain]

function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <motion.span
          className="section-tag"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          About Me
        </motion.span>

        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          {aboutMe.heading}
        </motion.h2>

        <div className="about__content">
          <motion.div
            className="about__text"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {aboutMe.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </motion.div>

          <motion.div
            className="about__highlights"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {aboutMe.highlights.map((item, idx) => {
              const Icon = icons[idx] || Code2
              return (
                <div className="about__highlight-card" key={idx}>
                  <div className="about__highlight-icon">
                    <Icon size={22} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
