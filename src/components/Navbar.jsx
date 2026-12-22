import React, { useEffect, useState } from 'react';
import { Command, FileDown, Menu, Moon, SlidersHorizontal, Sun, X } from 'lucide-react';
import { navLinks, personalInfo as defaultPersonalInfo } from '../data/portfolioData';
import './Navbar.css';

export function Navbar({
  personalInfo = defaultPersonalInfo,
  activeId,
  onDownloadCV,
  onOpenPalette,
  onOpenCustomizer,
  theme,
  onToggleTheme,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
      setScrollProgress(pct);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar navbar-scrolled">
      <div
        className="scroll-progress-bar"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <div className="container navbar-inner">
        <a href="#home" className="navbar-brand" aria-label="Go to top">
          <span className="brand-badge">{personalInfo.initials}</span>
          <span className="brand-text">
            {personalInfo.fullName}
            <span className="brand-sub">BIM • Pokhara</span>
          </span>
        </a>

        <nav className="navbar-links" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`nav-link ${activeId === link.id ? 'active' : ''}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar-actions">
          <button
            type="button"
            className="theme-toggle-btn"
            onClick={onOpenCustomizer}
            aria-label="Customize Portfolio & Auto Semester"
            title="Portfolio Studio (Edit & Auto-Semester)"
          >
            <SlidersHorizontal size={15} />
          </button>

          <button
            type="button"
            className="theme-toggle-btn"
            onClick={onOpenPalette}
            aria-label="Quick navigation (Ctrl+K)"
            title="Quick Jump (Ctrl+K)"
          >
            <Command size={15} />
          </button>

          <button
            type="button"
            className="theme-toggle-btn"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
          >
            {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
          </button>

          <button type="button" className="btn btn-secondary nav-cv-btn" onClick={onDownloadCV}>
            <FileDown size={15} />
            <span>CV</span>
          </button>

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`}>
        <nav className="mobile-drawer-nav" aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`mobile-nav-link ${activeId === link.id ? 'active' : ''}`}
              onClick={handleLinkClick}
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            className="btn btn-secondary mobile-cv-btn"
            onClick={() => {
              handleLinkClick();
              onOpenCustomizer?.();
            }}
          >
            <SlidersHorizontal size={16} />
            <span>Customize Portfolio &amp; Semester</span>
          </button>
          <button
            type="button"
            className="btn btn-secondary mobile-cv-btn"
            onClick={onToggleTheme}
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            <span>{theme === 'light' ? 'Midnight Dark Mode' : 'Aurora Light Mode'}</span>
          </button>
          <button
            type="button"
            className="btn btn-primary mobile-cv-btn"
            onClick={() => {
              handleLinkClick();
              onDownloadCV();
            }}
          >
            <FileDown size={17} />
            <span>Download CV</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
