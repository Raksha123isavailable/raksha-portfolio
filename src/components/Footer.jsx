import React from 'react';
import { Home, Github, Linkedin, Mail } from 'lucide-react';
import { navLinks, personalInfo } from '../data/portfolioData';
import './Footer.css';

export function Footer({ onExternalAction, onNavigate }) {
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
            <button
              key={link.id}
              type="button"
              className="footer-nav-btn"
              onClick={() => onNavigate?.(link.id)}
            >
              {link.label}
            </button>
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

          <button
            type="button"
            className="back-to-top"
            aria-label="Return to Home view"
            onClick={() => onNavigate?.('home')}
          >
            <Home size={15} />
            <span>Back to Home</span>
          </button>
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
