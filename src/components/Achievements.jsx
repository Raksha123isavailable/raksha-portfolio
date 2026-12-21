import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Code2,
  Maximize2,
  Sparkles,
  Trophy,
  Users,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  achievementsSummary as defaultAchievementsSummary,
  certificateShowcase as defaultCertificateShowcase,
} from '../data/portfolioData';
import { Tilt3DCard } from './Tilt3DCard';
import './Achievements.css';

const itemIconMap = {
  'nepal-topper': Trophy,
  'codefest-2026': Code2,
  'hult-prize': Users,
};

export function Achievements({
  achievementsSummary = defaultAchievementsSummary,
  certificateShowcase = defaultCertificateShowcase,
}) {
  const [previewCert, setPreviewCert] = useState(null);
  const [zoomedIn, setZoomedIn] = useState(false);

  useEffect(() => {
    if (!previewCert) {
      setZoomedIn(false);
      return undefined;
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setPreviewCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewCert]);

  return (
    <section id="achievements" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <span className="section-kicker">
            <Sparkles size={14} />
            <span>06 / Honors &amp; Certificates</span>
          </span>
          <h2 className="section-title">
            Honors, Hackathons &amp; <span className="gradient-text">Certificates</span>
          </h2>
          <p className="section-subtitle">
            Academic excellence, provincial hackathon recognition, and verified certificates in high
            clarity.
          </p>
        </motion.div>

        {/* Compact Top Honors Strip so Certificates Stay Large & Crystal Clear */}
        <div className="achievements-summary-grid">
          {achievementsSummary.map((item, idx) => {
            const Icon = itemIconMap[item.id] || Award;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
              >
                <Tilt3DCard
                  as="article"
                  maxTilt={5}
                  className={`achievement-highlight-card card card-interactive h-full ${
                    item.highlight ? 'is-featured-honor' : ''
                  }`}
                >
                  <div className="achievement-card-head">
                    <span className="achievement-icon">
                      <Icon size={17} />
                    </span>
                    <span className="achievement-category-pill">{item.category}</span>
                  </div>

                  <h3>{item.title}</h3>
                  <p className="achievement-issuer">
                    {item.issuer} • <span>{item.date}</span>
                  </p>
                </Tilt3DCard>
              </motion.div>
            );
          })}
        </div>

        {/* High-Clarity Certificate Showcase */}
        <div className="certificates-gallery-wrap">
          <div className="certificates-gallery-header">
            <h3>
              <Award size={19} />
              <span>Verified Certificates (Click Any Certificate to Enlarge)</span>
            </h3>
          </div>

          <div className="certificates-gallery-grid">
            {certificateShowcase.map((cert, idx) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
              >
                <article className="certificate-showcase-card card">
                  <button
                    type="button"
                    className="certificate-frame-btn"
                    onClick={() => setPreviewCert(cert)}
                    aria-label={`View full size ${cert.title}`}
                  >
                    <img
                      src={cert.imageSrc}
                      alt={cert.imageAlt}
                      className="certificate-full-img"
                    />
                    <span className="cert-zoom-badge">
                      <Maximize2 size={14} />
                      <span>Click for Full Clarity</span>
                    </span>
                  </button>

                  <div className="certificate-caption-body">
                    <div className="certificate-meta-row">
                      <span className="certificate-badge">{cert.badge}</span>
                      <span className="achievement-date">{cert.date}</span>
                    </div>
                    <h4>{cert.title}</h4>
                    <p>{cert.subtitle}</p>
                  </div>
                </article>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {previewCert && (
          <motion.div
            className="cert-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={previewCert.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewCert(null)}
          >
            <motion.div
              className="cert-modal-content"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ type: 'spring', stiffness: 300, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="cert-modal-header">
                <div>
                  <h4>{previewCert.title}</h4>
                  <p>
                    {previewCert.subtitle} • {previewCert.date}
                  </p>
                </div>
                <div className="cert-modal-actions">
                  <button
                    type="button"
                    className="cert-zoom-toggle"
                    onClick={() => setZoomedIn((prev) => !prev)}
                  >
                    {zoomedIn ? <ZoomOut size={16} /> : <ZoomIn size={16} />}
                    <span>{zoomedIn ? 'Fit Screen' : 'Zoom 1.5x'}</span>
                  </button>
                  <button
                    type="button"
                    className="cert-modal-close"
                    onClick={() => setPreviewCert(null)}
                    aria-label="Close certificate preview"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>
              <div className={`cert-modal-body ${zoomedIn ? 'is-zoomed' : ''}`}>
                <img src={previewCert.imageSrc} alt={previewCert.imageAlt} />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
