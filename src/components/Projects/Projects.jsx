import { motion } from 'framer-motion'
import {
  Github,
  ExternalLink,
  FolderGit2,
  Users,
  ListChecks,
  StickyNote,
  LineChart,
} from 'lucide-react'
import { projectsData } from '../../data/portfolioData'
import './Projects.css'

const icons = [FolderGit2, Users, ListChecks, StickyNote, LineChart]

function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="container">
        <motion.span
          className="section-tag"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Projects
        </motion.span>

        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          Featured Projects
        </motion.h2>

        <div className="projects__grid">
          {projectsData.map((project, idx) => {
            const Icon = icons[idx] || FolderGit2
            return (
              <motion.div
                className="projects__card"
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <div className="projects__thumbnail">
                  <Icon size={36} />
                </div>

                <div className="projects__body">
                  <h3>{project.title}</h3>
                  <p className="projects__description">{project.description}</p>

                  <div className="projects__tech">
                    {project.tech.map((tech) => (
                      <span key={tech} className="projects__tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* <div className="projects__links">
                    <a href={project.github} target="_blank" rel="noreferrer" className="projects__link-btn">
                      <Github size={16} /> Code
                    </a>
                    <a href={project.live} target="_blank" rel="noreferrer" className="projects__link-btn">
                      <ExternalLink size={16} /> Live Demo
                    </a>
                  </div> */}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* <p className="projects__note">
          Project links are placeholders — update the <code>github</code> and{' '}
          <code>live</code> fields in <code>src/data/portfolioData.js</code> with
          your real repository and demo URLs.
        </p> */}
      </div>
    </section>
  )
}

export default Projects
