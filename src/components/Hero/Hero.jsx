import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, ArrowDown, Download } from 'lucide-react'
import { personalInfo } from '../../data/portfolioData'
import './Hero.css'

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__bg-glow hero__bg-glow--1"></div>
      <div className="hero__bg-glow hero__bg-glow--2"></div>

      <div className="hero__container">
        <motion.div
          className="hero__text"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="hero__greeting">Hi, I'm</p>

          <h1 className="hero__name">{personalInfo.name}</h1>

          <h2 className="hero__role">
            <span className="gradient-text">{personalInfo.title}</span>
          </h2>

          <p className="hero__description">
            {personalInfo.experience} of experience building scalable full-stack
            applications with React.js, Node.js, Express.js, MySQL and MongoDB —
            with hands-on experience in AI-assisted development and Machine
            Learning. Based in {personalInfo.location}.
          </p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn--primary">
              View Projects
            </a>
            <a href={personalInfo.resumeUrl} download className="btn btn--secondary">
              <Download size={18} /> Download Resume
            </a>
          </div>

          <div className="hero__socials">
            <a href={personalInfo.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github size={22} />
            </a>
            <a href={personalInfo.linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Linkedin size={22} />
            </a>
            <a href={`mailto:${personalInfo.email}`} aria-label="Email">
              <Mail size={22} />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero__photo-wrap"
          initial={{ opacity: 0, x: 30, scale: 0.9 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div className="hero__photo-ring">
            <img
              src={personalInfo.profileImage}
              alt={personalInfo.name}
              className="hero__photo"
            />
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className="hero__scroll-indicator"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        aria-label="Scroll down"
      >
        <ArrowDown size={20} />
      </motion.a>
    </section>
  )
}

export default Hero
