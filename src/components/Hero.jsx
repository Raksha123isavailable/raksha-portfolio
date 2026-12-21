import React, { Component, Suspense, lazy, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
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
import { MagneticButton } from './MagneticButton';
import './Hero.css';

const RosePetals3D = lazy(() => import('./RosePetals3D'));

class PetalErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

const rotatingIdentities = [
  'BIM Student • Aspiring Software Developer • Technology Enthusiast',
  '3rd Semester Nepal Topper (2083) — Tribhuvan University',
  'Codefest 2026 Gandaki Province 2nd Runner-Up — Team SolveX',
];

export function Hero({
  personalInfo = defaultPersonalInfo,
  onExternalAction,
  onDownloadCV,
  onNavigate,
}) {
  const animatedInfoCards = [
    {
      id: 'education',
      label: 'Degree & Campus',
      value: `BIM • ${personalInfo.currentSemester}`,
      sub: `${personalInfo.college}, TU`,
      icon: GraduationCap,
      accent: 'cyan',
      tabId: 'academics',
    },
    {
      id: 'topper',
      label: 'University Honor',
      value: 'Nepal Topper (2083)',
      sub: `3rd Semester • ${personalInfo.university}`,
      icon: Trophy,
      accent: 'amber',
      tabId: 'academics',
    },
    {
      id: 'hackathon',
      label: 'Hackathon & Hult Prize',
      value: '2nd Runner-Up 2026',
      sub: 'Codefest Gandaki • Hult Organizing Team',
      icon: Award,
      accent: 'rose',
      tabId: 'achievements',
    },
    {
      id: 'location',
      label: 'Base & Focus',
      value: personalInfo.location,
      sub: 'React, Python, PHP, Java & SQLite',
      icon: MapPin,
      accent: 'purple',
      tabId: 'skills',
    },
  ];

  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, hovered: false });
  const [roleIndex, setRoleIndex] = useState(0);
  const heroRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % rotatingIdentities.length);
    }, 3600);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !heroRef.current) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.fromTo(
        '.gsap-line-inner',
        { yPercent: 110, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.85, stagger: 0.1, clearProps: 'transform,opacity' }
      ).fromTo(
        '.gsap-hero-stagger',
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65, stagger: 0.06, clearProps: 'transform,opacity' },
        '-=0.45'
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: Number((-y * 8).toFixed(2)),
      rotateY: Number((x * 10).toFixed(2)),
      hovered: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, hovered: false });
  };

  return (
    <section ref={heroRef} id="home" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-top-badges gsap-hero-stagger">
            <span className="hero-status-live">
              <span className="pulse-dot" aria-hidden="true" />
              <span>{personalInfo.availabilityBadge || 'Pokhara, Nepal • Open to Internships'}</span>
            </span>
            <span className="hero-rose-badge">
              <Sparkles size={13} />
              <span>{personalInfo.fullName} • Portfolio</span>
            </span>
          </div>

          <p className="hero-greeting gsap-hero-stagger">
            {personalInfo.fullName} — {personalInfo.courseShort} ({personalInfo.currentSemester}) •{' '}
            {personalInfo.university}
          </p>

          <h1 className="hero-title" aria-label="Turning Ideas Into Digital Experiences.">
            <span className="hero-line-mask">
              <span className="gsap-line-inner block">{personalInfo.heroHeadline}</span>
            </span>
            <span className="hero-line-mask">
              <span className="gsap-line-inner block gradient-text">
                {personalInfo.heroHighlight}
              </span>
            </span>
          </h1>

          <p key={roleIndex} className="hero-role-line gsap-hero-stagger">
            {rotatingIdentities[roleIndex]}
          </p>

          <p className="hero-description gsap-hero-stagger">
            Ambitious BIM student at <strong>{personalInfo.college}</strong> building practical web
            applications, relational databases, and citizen-focused software like the{' '}
            <strong>Community Issue Tracker</strong>.
          </p>

          {/* Animated Colorful Detail Cards */}
          <div className="hero-info-cards gsap-hero-stagger">
            {animatedInfoCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <motion.button
                  key={card.id}
                  type="button"
                  className={`hero-info-card accent-${card.accent}`}
                  onClick={() => onNavigate?.(card.tabId)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12 + index * 0.08, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -4, scale: 1.015 }}
                  whileTap={{ scale: 0.985 }}
                >
                  <span className="hero-info-icon" aria-hidden="true">
                    <Icon size={17} />
                  </span>
                  <span className="hero-info-text">
                    <span className="hero-info-label">{card.label}</span>
                    <strong className="hero-info-value">{card.value}</strong>
                    <span className="hero-info-sub">{card.sub}</span>
                  </span>
                </motion.button>
              );
            })}
          </div>

          <div className="hero-actions gsap-hero-stagger">
            <MagneticButton
              className="btn btn-primary btn-hero-lg"
              onClick={() => onNavigate?.('featured-project')}
            >
              <span>Explore My Work</span>
              <ArrowRight size={18} />
            </MagneticButton>
            <MagneticButton
              className="btn btn-secondary btn-hero-lg"
              onClick={() => onNavigate?.('contact')}
            >
              <Mail size={18} />
              <span>Let&apos;s Connect</span>
            </MagneticButton>
          </div>

          <div className="hero-inline-links gsap-hero-stagger">
            <button
              type="button"
              className="hero-text-link"
              onClick={() => onExternalAction(personalInfo.github, 'GitHub Profile')}
            >
              <Github size={15} />
              <span>{personalInfo.githubUsername}</span>
            </button>
            <span className="link-sep" aria-hidden="true">
              /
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
              /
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
              /
            </span>
            <button type="button" className="hero-text-link" onClick={onDownloadCV}>
              <FileDown size={15} />
              <span>Resume</span>
            </button>
          </div>
        </div>

        {/* 3D Flowing Red Rose Petals + Pop-Out Portrait */}
        <div
          className="hero-visual gsap-hero-stagger"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <div
            className={`hero-popout-stage ${tilt.hovered ? 'is-hovered' : ''}`}
            style={{
              transform: `perspective(1100px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
            }}
          >
            <div className="hero-photo-frame card">
              <div className="hero-photo-stage-box">
                <div className="hero-photo-backdrop-slot" aria-hidden="true" />

                <div className="hero-photo-popout-wrapper">
                  <div className="hero-photo-crop">
                    <img
                      src={personalInfo.profileImage}
                      alt={`${personalInfo.fullName} portrait`}
                      className="hero-photo-img"
                    />
                  </div>
                  <div className="photo-shine-sweep" aria-hidden="true" />
                </div>

                {/* Live Three.js 3D Flowing Red Rose Petals over portrait */}
                <div className="hero-rose-overlay" aria-hidden="true">
                  <PetalErrorBoundary>
                    <Suspense fallback={null}>
                      <RosePetals3D />
                    </Suspense>
                  </PetalErrorBoundary>
                </div>
              </div>

              <div className="hero-portrait-caption">
                <span className="portrait-honor-tag">3rd Sem Nepal Topper • 2083</span>
                <p>{personalInfo.college} • {personalInfo.university}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
