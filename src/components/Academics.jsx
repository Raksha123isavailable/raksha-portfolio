import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Building2, Calendar, CheckCircle2, GraduationCap, MapPin } from 'lucide-react';
import { academicData as defaultAcademicData } from '../data/portfolioData';
import { useCountUp } from '../hooks/useCountUp';
import { Tilt3DCard } from './Tilt3DCard';
import './Academics.css';

function AcademicStatCard({ item }) {
  const isGpa = item.value.includes('GPA');
  const numericGpa = isGpa ? parseFloat(item.value) : null;
  const { ref, displayValue } = useCountUp(numericGpa || 0, 2, 1100);

  return (
    <Tilt3DCard className="academic-stat-card card card-interactive" maxTilt={8}>
      <div ref={ref}>
        <span className="stat-label">{item.label}</span>
        <strong className={`stat-value ${item.highlight ? 'gpa-highlight' : ''}`}>
          {isGpa ? `${displayValue} GPA` : item.value}
        </strong>
        <p className="stat-detail">{item.detail}</p>
      </div>
    </Tilt3DCard>
  );
}

const formalIds = new Set(['bim', 'grade-12', 'see']);

export function Academics({ academicData = defaultAcademicData }) {
  const [timelineTab, setTimelineTab] = useState('formal');
  const { distinctionsPanel, semesterRecords = [] } = academicData;

  const visibleTimeline = academicData.timeline.filter((entry) =>
    timelineTab === 'formal' ? formalIds.has(entry.id) : !formalIds.has(entry.id)
  );

  return (
    <section id="academics" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <span className="section-kicker">
            <GraduationCap size={14} />
            <span>02 / Education &amp; Milestones</span>
          </span>
          <h2 className="section-title">
            Educational Journey &amp; <span className="gradient-text">Academic Honors</span>
          </h2>
          <p className="section-subtitle">
            From SEE and +2 Science to my Bachelor of Information Management (BIM) studies at
            Janapriya Multiple Campus, Tribhuvan University.
          </p>
        </motion.div>

        {/* Academic Performance Cards with 3D Tilt + Count-Up Animation */}
        <motion.div
          className="academic-highlights-grid"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.05 }}
        >
          {academicData.highlights.map((item) => (
            <AcademicStatCard key={item.label} item={item} />
          ))}
        </motion.div>

        {/* Education Timeline + Academic Distinctions */}
        <div className="academics-split">
          <div className="timeline-panel">
            <div className="timeline-panel-head">
              <h3 className="subsection-heading">
                <Award size={18} />
                <span>Milestone Timeline</span>
              </h3>

              <div className="academics-filter-tabs" role="tablist" aria-label="Timeline filter">
                <button
                  type="button"
                  role="tab"
                  aria-selected={timelineTab === 'formal'}
                  className={`timeline-filter-btn ${timelineTab === 'formal' ? 'active' : ''}`}
                  onClick={() => setTimelineTab('formal')}
                >
                  Degrees &amp; School
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={timelineTab === 'events'}
                  className={`timeline-filter-btn ${timelineTab === 'events' ? 'active' : ''}`}
                  onClick={() => setTimelineTab('events')}
                >
                  Hackathon &amp; Hult Prize
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={timelineTab === 'semesters'}
                  className={`timeline-filter-btn ${timelineTab === 'semesters' ? 'active' : ''}`}
                  onClick={() => setTimelineTab('semesters')}
                >
                  1st–8th Sem Tracker
                </button>
              </div>
            </div>

            {timelineTab === 'semesters' ? (
              <div className="semester-grid tracker-view">
                {semesterRecords.map((rec) => (
                  <div
                    key={rec.semester}
                    className={`semester-card ${
                      rec.status === 'Current' ? 'is-current' : ''
                    }`}
                  >
                    <div className="semester-top">
                      <span className="semester-name">{rec.name}</span>
                      <span
                        className={`semester-badge ${
                          rec.status === 'Current' ? 'current' : ''
                        }`}
                      >
                        {rec.status}
                      </span>
                    </div>
                    <div className="semester-result">{rec.result}</div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="timeline-list">
                {visibleTimeline.map((entry) => (
                  <Tilt3DCard
                    key={entry.id}
                    as="article"
                    className="timeline-item card card-interactive"
                    maxTilt={4}
                    scale={1.01}
                  >
                    <div className="timeline-marker" aria-hidden="true" />
                    <div className="timeline-top">
                      <span className="timeline-period">
                        <Calendar size={13} />
                        <span>{entry.period}</span>
                      </span>
                      <span className="timeline-status">{entry.status}</span>
                    </div>

                    <h4>{entry.title}</h4>

                    <div className="timeline-institution">
                      <span>
                        <Building2 size={14} />
                        {entry.institution}
                      </span>
                      {entry.affiliation && <span>• {entry.affiliation}</span>}
                      <span>
                        <MapPin size={14} />
                        {entry.location}
                      </span>
                    </div>

                    <p className="timeline-description">{entry.description}</p>

                    <ul className="timeline-highlights">
                      {entry.highlights.map((hl) => (
                        <li key={hl}>
                          <CheckCircle2 size={14} />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </Tilt3DCard>
                ))}
              </div>
            )}
          </div>

          <Tilt3DCard className="semesters-panel card" maxTilt={4} scale={1.01}>
            <div className="semesters-header">
              <div>
                <h3 className="subsection-heading">{distinctionsPanel.title}</h3>
                <p className="semesters-note">{distinctionsPanel.summary}</p>
              </div>
            </div>

            <div className="semester-grid">
              {distinctionsPanel.cards.map((cardItem) => (
                <div
                  key={cardItem.title}
                  className={`semester-card ${cardItem.highlight ? 'is-current' : ''}`}
                >
                  <div className="semester-top">
                    <span className="semester-name">{cardItem.title}</span>
                    <span className={`semester-badge ${cardItem.highlight ? 'current' : ''}`}>
                      {cardItem.badge}
                    </span>
                  </div>
                  <div className="semester-result">{cardItem.detail}</div>
                </div>
              ))}
            </div>
          </Tilt3DCard>
        </div>
      </div>
    </section>
  );
}
