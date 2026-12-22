import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  Code2,
  Copy,
  FileDown,
  FolderGit2,
  Github,
  GraduationCap,
  Home,
  Mail,
  Search,
  SlidersHorizontal,
  User,
  X,
} from 'lucide-react';
import { personalInfo as defaultPersonalInfo } from '../data/portfolioData';
import './CommandPalette.css';

export function CommandPalette({
  personalInfo = defaultPersonalInfo,
  isOpen,
  onClose,
  onOpenCustomizer,
  onExternalAction,
  onDownloadCV,
  onNotify,
}) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      return undefined;
    }
    inputRef.current?.focus();
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const actions = useMemo(
    () => [
      { id: 'home', label: 'Go to Top & Profile Portrait', group: 'Navigate', icon: Home, href: '#home' },
      { id: 'about', label: 'About Raksha Chhetri', group: 'Navigate', icon: User, href: '#about' },
      {
        id: 'academics',
        label: 'Academic Journey & Nepal Topper (2083)',
        group: 'Navigate',
        icon: GraduationCap,
        href: '#academics',
      },
      { id: 'skills', label: 'Technical Skills & Stack', group: 'Navigate', icon: Code2, href: '#skills' },
      {
        id: 'project',
        label: 'Interactive Community Issue Tracker Demo',
        group: 'Navigate',
        icon: FolderGit2,
        href: '#featured-project',
      },
      {
        id: 'achievements',
        label: 'Verified Certificates (Codefest 2026 & Hult Prize)',
        group: 'Navigate',
        icon: Award,
        href: '#achievements',
      },
      { id: 'contact', label: 'Contact & Send Message', group: 'Navigate', icon: Mail, href: '#contact' },
      {
        id: 'copy-email',
        label: `Copy Email (${personalInfo.email})`,
        group: 'Quick Actions',
        icon: Copy,
        run: async () => {
          try {
            await navigator.clipboard.writeText(personalInfo.email);
            onNotify('Email Copied', `${personalInfo.email} copied to clipboard.`);
          } catch {
            onNotify('Email Address', personalInfo.email);
          }
        },
      },
      {
        id: 'github',
        label: `Open GitHub (@${personalInfo.githubUsername})`,
        group: 'Quick Actions',
        icon: Github,
        run: () => onExternalAction(personalInfo.github, 'GitHub Profile'),
      },
      {
        id: 'customize',
        label: 'Open Portfolio Studio (Auto-Semester & Custom Editor)',
        group: 'Quick Actions',
        icon: SlidersHorizontal,
        run: () => onOpenCustomizer?.(),
      },
      {
        id: 'cv',
        label: 'Download Curriculum Vitae (CV)',
        group: 'Quick Actions',
        icon: FileDown,
        run: () => onDownloadCV(),
      },
    ],
    [
      onDownloadCV,
      onExternalAction,
      onNotify,
      onOpenCustomizer,
      personalInfo.email,
      personalInfo.github,
      personalInfo.githubUsername,
    ]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) || item.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  if (!isOpen) return null;

  const triggerItem = (item) => {
    onClose();
    if (item.href) {
      const target = document.querySelector(item.href);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (item.run) item.run();
  };

  return (
    <div
      className="cmd-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Quick portfolio command palette"
      onClick={onClose}
    >
      <div className="cmd-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-search-row">
          <Search size={18} className="cmd-search-icon" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && filtered.length > 0) {
                e.preventDefault();
                triggerItem(filtered[0]);
              }
            }}
            placeholder="Jump to section, certificates, project simulator, or GitHub..."
            aria-label="Search portfolio commands"
          />
          <button
            type="button"
            className="cmd-close-btn"
            onClick={onClose}
            aria-label="Close quick search"
          >
            <X size={17} />
          </button>
        </div>

        <div className="cmd-results">
          {filtered.length === 0 ? (
            <div className="cmd-empty">No matching actions found.</div>
          ) : (
            filtered.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  className="cmd-item"
                  onClick={() => triggerItem(item)}
                >
                  <span className="cmd-item-icon">
                    <Icon size={16} />
                  </span>
                  <span className="cmd-item-label">{item.label}</span>
                  <span className="cmd-item-group">{item.group}</span>
                </button>
              );
            })
          )}
        </div>

        <div className="cmd-footer">
          <span>Tip: Press Esc to close</span>
          <span>Ctrl + K</span>
        </div>
      </div>
    </div>
  );
}
