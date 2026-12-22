import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { navLinks, personalInfo as defaultPersonalInfo } from '../data/portfolioData';
import './Footer.css';

export function Footer({ personalInfo = defaultPersonalInfo, onExternalAction }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <strong>{personalInfo.fullName}</strong>
          <p>{personalInfo.identity}</p>
          <span>
            {personalInfo.course} ({personalInfo.currentSemester}) • {personalInfo.college},{' '}
            {personalInfo.university} • {personalInfo.location}
          </span>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          {navLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="footer-right">
          <div className="footer-socials">
            <button
              type="button"
              aria-label="GitHub"
              onClick={() => onExternalAction(personalInfo.github, 'GitHub Profile')}
            >
              <Github size={17} />
            </button>
            <button
              type="button"
              aria-label="LinkedIn"
              onClick={() => onExternalAction(personalInfo.linkedin, 'LinkedIn Profile')}
            >
              <Linkedin size={17} />
            </button>
            <button
              type="button"
              aria-label="Email"
              onClick={() => onExternalAction(`mailto:${personalInfo.email}`, 'Email Address')}
            >
              <Mail size={17} />
            </button>
          </div>

          <a href="#home" className="back-to-top" aria-label="Back to top">
            <ArrowUp size={15} />
            <span>Back to top</span>
          </a>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>
          &copy; {currentYear} {personalInfo.fullName}. Built with React.js.
        </p>
        <p>{personalInfo.location}</p>
      </div>
    </footer>
  );
}
