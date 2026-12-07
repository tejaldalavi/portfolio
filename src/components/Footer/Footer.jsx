import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react'
import { personalInfo } from '../../data/portfolioData'
import './Footer.css'

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__container">
        <p className="footer__text">
          © {year} {personalInfo.name}. Built with React.js &amp; Vite.
        </p>

        <div className="footer__socials">
          <a href={personalInfo.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github size={18} />
          </a>
          <a href={personalInfo.linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Linkedin size={18} />
          </a>
          <a href={`mailto:${personalInfo.email}`} aria-label="Email">
            <Mail size={18} />
          </a>
        </div>

        <a href="#home" className="footer__back-top" aria-label="Back to top">
          <ArrowUp size={18} />
        </a>
      </div>
    </footer>
  )
}

export default Footer
