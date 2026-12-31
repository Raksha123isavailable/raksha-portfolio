import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Code2, Database, Layers, MapPin, User } from 'lucide-react';
import {
  aboutData as defaultAboutData,
  personalInfo as defaultPersonalInfo,
} from '../data/portfolioData';
import { useCountUp } from '../hooks/useCountUp';
import { Tilt3DCard } from './Tilt3DCard';
import './About.css';

const focusIcons = [Code2, Database, Layers, BookOpen];

function AnimatedStat({ target, decimals = 0, suffix = '', label }) {
  const { ref, displayValue } = useCountUp(target, decimals, 1300);
  return (
    <div ref={ref} className="about-info-item">
      <span className="info-key">{label}</span>
      <span className="info-val gradient-text text-lg font-extrabold">
        {displayValue}
        {suffix}
      </span>
    </div>
  );
}

export function About({
  aboutData = defaultAboutData,
  personalInfo = defaultPersonalInfo,
}) {
  return (
    <section id="about" className="section section-alt">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <span className="section-kicker">
            <User size={14} />
            <span>01 / About Me</span>
          </span>
          <h2 className="section-title">
            Blending <span className="gradient-text">Technology &amp; Management</span>
          </h2>
          <p className="section-subtitle">
            {personalInfo.course} ({personalInfo.currentSemester}) at {personalInfo.college},{' '}
            {personalInfo.university}
          </p>
        </motion.div>

        <div className="about-layout">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06 }}
          >
            <Tilt3DCard className="about-story card" maxTilt={4} scale={1.01}>
              <div className="about-story-header">
                <span className="about-badge">
                  <MapPin size={14} />
                  <span>{personalInfo.location}</span>
                </span>
                <span className="about-badge secondary">{personalInfo.currentSemester} BIM</span>
              </div>

              <div className="about-paragraphs">
                {aboutData.paragraphs.map((text, idx) => (
                  <p key={idx}>{text}</p>
                ))}
              </div>

              <div className="personality-highlights-box">
                <span className="personality-box-label">Core Strengths &amp; Personality</span>
                <div className="personality-tags-grid">
                  <span className="personality-tag is-accent">National Topper Mindset</span>
                  <span className="personality-tag">Analytical Problem Solver</span>
                  <span className="personality-tag">Collaborative Team Leader</span>
                  <span className="personality-tag">Practical Civic-Tech Builder</span>
                </div>
              </div>

              <div className="about-info-grid">
                <div className="about-info-item">
                  <span className="info-key">Academic Rank</span>
                  <span className="info-val">Nepal Topper (2083)</span>
                </div>
                <div className="about-info-item">
                  <span className="info-key">Current Degree</span>
                  <span className="info-val">BIM • {personalInfo.currentSemesterShort}</span>
                </div>
                <div className="about-info-item">
                  <span className="info-key">University</span>
                  <span className="info-val">{personalInfo.university}</span>
                </div>
                <AnimatedStat target={11} decimals={0} suffix=" Features" label="Issue Tracker" />
              </div>
            </Tilt3DCard>
          </motion.div>

          <div className="about-focus-grid">
            {aboutData.focusAreas.map((area, index) => {
              const Icon = focusIcons[index % focusIcons.length];
              return (
                <motion.div
                  key={area.title}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                >
                  <Tilt3DCard
                    as="article"
                    className="focus-card card card-interactive"
                    maxTilt={7}
                  >
                    <div className="focus-icon-wrap">
                      <Icon size={20} />
                    </div>
                    <h3>{area.title}</h3>
                    <p>{area.description}</p>
                  </Tilt3DCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
