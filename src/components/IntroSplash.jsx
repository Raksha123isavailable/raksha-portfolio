import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import './IntroSplash.css';

export function IntroSplash({
  fullName = 'Raksha Chhetri',
  subtitle = 'BIM Student • Aspiring Software Developer',
  location = 'Pokhara, Nepal',
  onComplete,
}) {
  const parts = fullName.trim().split(/\s+/);
  const firstName = parts[0] || fullName;
  const lastName = parts.slice(1).join(' ');

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const delay = prefersReduced ? 350 : 1850;
    const timer = setTimeout(() => {
      onComplete?.();
    }, delay);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="intro-splash"
      role="status"
      aria-label={`Welcome to ${fullName}'s portfolio`}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -18, transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] } }}
    >
      <div className="intro-splash-backdrop" aria-hidden="true" />

      <div className="intro-splash-inner">
        <motion.span
          className="intro-kicker"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          {location} • Portfolio
        </motion.span>

        <h1 className="intro-name-display" aria-label={fullName}>
          <span className="intro-word-mask">
            <motion.span
              className="intro-word-first"
              initial={{ y: '110%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              {firstName}
            </motion.span>
          </span>
          {lastName && (
            <span className="intro-word-mask">
              <motion.span
                className="intro-word-last"
                initial={{ y: '110%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.65, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              >
                {lastName}
              </motion.span>
            </span>
          )}
        </h1>

        <motion.div
          className="intro-accent-rule"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        />

        <motion.p
          className="intro-subtitle"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.68, ease: [0.22, 1, 0.36, 1] }}
        >
          {subtitle}
        </motion.p>
      </div>
    </motion.div>
  );
}
