import { motion } from 'framer-motion'
import { BrainCircuit, Database, Sparkles } from 'lucide-react'
import { aimlExperience } from '../../data/portfolioData'
import { aimlExperience2 } from '../../data/portfolioData'
import './AIML.css'

function AIML() {
  return (
    <section id="aiml" className="aiml">
      <div className="container">
        <motion.span
          className="section-tag"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          AI &amp; Machine Learning
        </motion.span>

        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          Research &amp; AI/ML Work
        </motion.h2>

        <motion.div
          className="aiml__card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="aiml__card-main">
            <div className="aiml__card-header">
              <div className="aiml__icon">
                <BrainCircuit size={24} />
              </div>
              <div>
                <h3>Statistical Analysis of Competitive Examination Performance (MTSE)</h3>
                <p className="aiml__meta">
                  {aimlExperience.organization} &middot; {aimlExperience.duration}
                </p>
                <span className="aiml__badge">{aimlExperience.type}</span>
              </div>
            </div>

            <ul className="aiml__points">
              {aimlExperience.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </div>

          <div className="aiml__stat-card">
            <Database size={28} className="aiml__stat-icon" />
            <span className="aiml__stat-value">{aimlExperience.stat.value}</span>
            <span className="aiml__stat-label">{aimlExperience.stat.label}</span>
            <div className="aiml__stat-footer">
              {/* <Sparkles size={14} /> */}
              <span>Python · Power BI · Statistical Analysis · EDA</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="aiml__card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ marginTop: '2rem' }}
        >
          <div className="aiml__card-main">
            <div className="aiml__card-header">
              <div className="aiml__icon">
                <BrainCircuit size={24} />
              </div>
              <div>
                <h3>Hybrid Machine Learning Framework for Question–Answer Pattern Analysis and Predictive Modelling</h3>
                <p className="aiml__meta">
                  {aimlExperience2.organization} &middot; {aimlExperience2.duration}
                </p>
                <span className="aiml__badge">{aimlExperience2.type}</span>
              </div>
            </div>

            <ul className="aiml__points">
              {aimlExperience2.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </div>

          <div className="aiml__stat-card">
            <Database size={28} className="aiml__stat-icon" />
            <span className="aiml__stat-value">{aimlExperience2.stat.value}</span>
            <span className="aiml__stat-label">{aimlExperience2.stat.label}</span>
            <div className="aiml__stat-footer">
              {/* <Sparkles size={14} /> */}
              <span>Python · NLP · SBERT · XGBoost · Cosine Similarity</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default AIML
