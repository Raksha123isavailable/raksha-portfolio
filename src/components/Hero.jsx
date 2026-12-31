import React from 'react';
import {
  ArrowRight,
  Award,
  ChevronDown,
  Code2,
  FileDown,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { isPlaceholderValue, personalInfo as defaultPersonalInfo } from '../data/portfolioData';
import { Tilt3DCard } from './Tilt3DCard';
import './Hero.css';

export function Hero({
  personalInfo = defaultPersonalInfo,
  onExternalAction,
  onDownloadCV,
  onNavigate,
}) {
  const highlights = [
    {
      id: 'education',
      label: 'Program & Campus',
      value: `${personalInfo.courseShort} • ${personalInfo.currentSemester}`,
      sub: `${personalInfo.college}, TU`,
      icon: GraduationCap,
      targetId: 'academics',
    },
    {
      id: 'topper',
      label: 'National Distinction',
      value: '3rd Sem Nepal Topper',
      sub: `2083 BS • ${personalInfo.university}`,
      icon: Trophy,
      targetId: 'academics',
    },
    {
      id: 'hackathon',
      label: 'Hackathon & Organizing',
      value: '2nd Runner-Up • Codefest 2026',
      sub: 'Team SolveX • Hult Prize Event Team',
      icon: Award,
      targetId: 'achievements',
    },
    {
      id: 'location',
      label: 'Location & Stack',
      value: personalInfo.location,
      sub: 'React, Python, PHP, Java & SQL',
      icon: MapPin,
      targetId: 'skills',
    },
  ];

  return (
    <section id="home" className="hero-section">
      <div className="container hero-grid">
        {/* Floating Sculpted 3D Portrait Showcase — No Boxy Outer Card */}
        <div className="hero-visual">
          <Tilt3DCard className="hero-portrait-showcase" maxTilt={9} scale={1.02}>
            <div className="portrait-ambient-aura" aria-hidden="true" />
            <div className="portrait-orbit-ring" aria-hidden="true">
              <span className="portrait-orbit-dot" />
            </div>

            <div className="portrait-floating-badge badge-top-left">
              <Trophy size={13} />
              <span>3rd Sem Nepal Topper • 2083</span>
            </div>

            <div className="portrait-floating-badge badge-right">
              <Code2 size={13} />
              <span>BIM • {personalInfo.currentSemesterShort}</span>
            </div>

            <div className="hero-photo-ring">
              <div className="hero-photo-crop">
                <img
                  src={personalInfo.profileImage}
                  alt={`${personalInfo.fullName} portrait`}
                  className="hero-photo-img"
                />
              </div>
            </div>

            <div className="portrait-glass-nameplate">
              <div className="nameplate-top">
                <strong className="portrait-name-tag">{personalInfo.fullName}</strong>
                <span className="nameplate-sparkle" aria-hidden="true">
                  <Sparkles size={14} />
                </span>
              </div>
              <span className="portrait-role-tag">
                Aspiring Software Developer • Pokhara
              </span>
              <span className="portrait-univ-tag">
                {personalInfo.college} • {personalInfo.university}
              </span>
            </div>
          </Tilt3DCard>
        </div>

        {/* Clean Human Editorial Intro */}
        <div className="hero-content">
          <div className="hero-eyebrow-row">
            <span className="hero-status-live">
              <span className="status-dot" aria-hidden="true" />
              <span>{personalInfo.availabilityBadge || 'Pokhara, Nepal • Open to Internships'}</span>
            </span>
          </div>

          <p className="hero-greeting">
            {personalInfo.courseShort} ({personalInfo.currentSemester}) • {personalInfo.university}
          </p>

          <h1 className="hero-title">
            {personalInfo.heroHeadline}{' '}
            <span className="hero-title-serif">{personalInfo.heroHighlight}</span>
          </h1>

          <p className="hero-description">
            I am <strong>{personalInfo.fullName}</strong>, a{' '}
            <span className="hero-key-trait">{personalInfo.currentSemester} BIM student</span> at{' '}
            <strong>{personalInfo.college}</strong> ({personalInfo.university}), Pokhara, and{' '}
            <span className="hero-key-trait">3rd Semester Nepal Topper (2083)</span>. Focused on
            clarity, teamwork, and practical engineering, I build structured web applications and
            database systems — highlighted by my flagship civic-tech project,{' '}
            <strong>Community Issue Tracker</strong>.
          </p>

          <div className="hero-personality-strip" aria-label="Key strengths and qualities">
            <span className="personality-chip highlight">Nepal Topper • 2083 BS</span>
            <span className="personality-chip">Problem-Solving Mindset</span>
            <span className="personality-chip">Codefest 2026 • 2nd Runner-Up</span>
            <span className="personality-chip">Hult Prize Organizing Team</span>
          </div>

          <div className="hero-ledger-grid">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.id}
                  href={`#${item.targetId}`}
                  className="hero-ledger-item"
                  onClick={(e) => {
                    if (onNavigate) {
                      e.preventDefault();
                      onNavigate(item.targetId);
                    }
                  }}
                >
                  <span className="hero-ledger-icon" aria-hidden="true">
                    <Icon size={16} />
                  </span>
                  <span className="hero-ledger-text">
                    <span className="hero-ledger-label">{item.label}</span>
                    <strong className="hero-ledger-value">{item.value}</strong>
                    <span className="hero-ledger-sub">{item.sub}</span>
                  </span>
                </a>
              );
            })}
          </div>

          <div className="hero-actions">
            <a
              href="#featured-project"
              className="btn btn-primary"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('featured-project');
                }
              }}
            >
              <span>View Featured Project</span>
              <ArrowRight size={17} />
            </a>
            <a
              href="#contact"
              className="btn btn-secondary"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('contact');
                }
              }}
            >
              <Mail size={17} />
              <span>Get in Touch</span>
            </a>
          </div>

          <div className="hero-inline-links">
            <button
              type="button"
              className="hero-text-link"
              onClick={() => onExternalAction(personalInfo.github, 'GitHub Profile')}
            >
              <Github size={15} />
              <span>{personalInfo.githubUsername}</span>
            </button>
            <span className="link-sep" aria-hidden="true">
              •
            </span>
            <button
              type="button"
              className="hero-text-link"
              onClick={() => onExternalAction(personalInfo.linkedin, 'LinkedIn Profile')}
            >
              <Linkedin size={15} />
              <span>{personalInfo.linkedinName}</span>
            </button>
            <span className="link-sep" aria-hidden="true">
              •
            </span>
            <button
              type="button"
              className="hero-text-link"
              onClick={() =>
                onExternalAction(
                  isPlaceholderValue(personalInfo.email)
                    ? personalInfo.email
                    : `mailto:${personalInfo.email}`,
                  'Email Address'
                )
              }
            >
              <Mail size={15} />
              <span>{personalInfo.email}</span>
            </button>
            <span className="link-sep" aria-hidden="true">
              •
            </span>
            <button type="button" className="hero-text-link" onClick={onDownloadCV}>
              <FileDown size={15} />
              <span>CV</span>
            </button>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="hero-scroll-down"
        aria-label="Scroll down to About section"
        onClick={(e) => {
          if (onNavigate) {
            e.preventDefault();
            onNavigate('about');
          }
        }}
      >
        <span>Scroll down</span>
        <ChevronDown size={15} />
      </a>
    </section>
  );
}
