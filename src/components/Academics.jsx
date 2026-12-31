import React from 'react';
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

export function Academics({ academicData = defaultAcademicData }) {
  const { distinctionsPanel, semesterRecords = [] } = academicData;
  const completedAndCurrentSemesters = semesterRecords.filter(
    (rec) => rec.status !== 'Upcoming'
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

        {/* Academic Performance Cards */}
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

        {/* Full Education Timeline + Academic Distinctions + 1st–8th Sem Tracker */}
        <div className="academics-split">
          <div className="timeline-panel">
            <h3 className="subsection-heading">
              <Award size={18} />
              <span>Education &amp; Campus Timeline</span>
            </h3>

            <div className="timeline-list">
              {academicData.timeline.map((entry) => (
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

                  {entry.highlights && entry.highlights.length > 0 && (
                    <ul className="timeline-highlights">
                      {entry.highlights.map((hl) => (
                        <li key={hl}>
                          <CheckCircle2 size={14} />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </Tilt3DCard>
              ))}
            </div>
          </div>

          <div className="academics-side-stack">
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

            <Tilt3DCard className="semesters-panel card" maxTilt={4} scale={1.01}>
              <div className="semesters-header">
                <div>
                  <h3 className="subsection-heading">BIM Completed &amp; Current Semesters</h3>
                  <p className="semesters-note">
                    Completed BIM semesters alongside my active semester — updates automatically as each new semester begins.
                  </p>
                </div>
              </div>

              <div className="semester-grid">
                {completedAndCurrentSemesters.map((rec) => (
                  <div
                    key={rec.semester}
                    className={`semester-card ${rec.status === 'Current' ? 'is-current' : ''}`}
                  >
                    <div className="semester-top">
                      <span className="semester-name">{rec.name}</span>
                      <span
                        className={`semester-badge ${rec.status === 'Current' ? 'current' : ''}`}
                      >
                        {rec.status}
                      </span>
                    </div>
                    <div className="semester-result">{rec.result}</div>
                  </div>
                ))}
              </div>
            </Tilt3DCard>
          </div>
        </div>
      </div>
    </section>
  );
}
