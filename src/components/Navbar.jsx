import React, { useState } from 'react';
import { Command, FileDown, Menu, Moon, SlidersHorizontal, Sun, X } from 'lucide-react';
import { navLinks, personalInfo as defaultPersonalInfo } from '../data/portfolioData';
import './Navbar.css';

export function Navbar({
  personalInfo = defaultPersonalInfo,
  activeId,
  onNavigate,
  onDownloadCV,
  onOpenPalette,
  onOpenCustomizer,
  theme,
  onToggleTheme,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleTabSelect = (id) => {
    setMenuOpen(false);
    onNavigate?.(id);
  };

  return (
    <header className="navbar navbar-scrolled">
      <div className="container navbar-inner">
        <button
          type="button"
          className="navbar-brand"
          aria-label="Go to Home view"
          onClick={() => handleTabSelect('home')}
        >
          <span className="brand-badge">{personalInfo.initials}</span>
          <span className="brand-text">
            {personalInfo.fullName}
            <span className="brand-sub">BIM • Pokhara</span>
          </span>
        </button>

        <nav className="navbar-links" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              className={`nav-link ${activeId === link.id ? 'active' : ''}`}
              aria-current={activeId === link.id ? 'page' : undefined}
              onClick={() => handleTabSelect(link.id)}
            >
              {link.label}
            </button>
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
            <button
              key={link.id}
              type="button"
              className={`mobile-nav-link ${activeId === link.id ? 'active' : ''}`}
              onClick={() => handleTabSelect(link.id)}
            >
              {link.label}
            </button>
          ))}
          <button
            type="button"
            className="btn btn-secondary mobile-cv-btn"
            onClick={() => {
              setMenuOpen(false);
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
              setMenuOpen(false);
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
