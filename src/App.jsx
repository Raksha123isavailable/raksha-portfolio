import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Info, X } from 'lucide-react';
import { isPlaceholderValue, navLinks, portfolioDefaults } from './data/portfolioData';
import {
  loadStoredOverrides,
  resolvePortfolioData,
  saveStoredOverrides,
} from './utils/portfolioEngine';
import { useScrollSpy } from './hooks/useScrollSpy';
import { BackgroundLayers } from './components/BackgroundLayers';
import { IntroSplash } from './components/IntroSplash';
import { CommandPalette } from './components/CommandPalette';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Academics } from './components/Academics';
import { Skills } from './components/Skills';
import { FeaturedProject } from './components/FeaturedProject';
import { SampleProjects } from './components/SampleProjects';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { PortfolioCustomizer } from './components/PortfolioCustomizer';

export function App() {
  const sectionIds = useMemo(() => navLinks.map((link) => link.id), []);
  const [toast, setToast] = useState(null);
  const [introComplete, setIntroComplete] = useState(false);
  const activeId = useScrollSpy(sectionIds, introComplete);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [customizerOpen, setCustomizerOpen] = useState(false);
  const [theme, setTheme] = useState('light');
  const [overrides, setOverrides] = useState(() => loadStoredOverrides());
  const [previewDate, setPreviewDate] = useState(() => new Date());

  const resolvedData = useMemo(
    () => resolvePortfolioData(portfolioDefaults, overrides, previewDate),
    [overrides, previewDate]
  );

  const {
    personalInfo,
    aboutData,
    academicData,
    skillCategories,
    featuredProject,
    sampleProjects,
    achievementsSummary,
    certificateShowcase,
  } = resolvedData;

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.title = `${personalInfo.fullName} | ${personalInfo.courseShort} (${personalInfo.currentSemesterShort}) Portfolio`;
  }, [personalInfo.fullName, personalInfo.courseShort, personalInfo.currentSemesterShort]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const showToast = useCallback((title, message) => {
    setToast({ title, message, id: Date.now() });
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 4500);
    return () => clearTimeout(timer);
  }, [toast]);

  const handleSaveOverrides = useCallback((nextOverrides) => {
    setOverrides(nextOverrides);
    saveStoredOverrides(nextOverrides);
  }, []);

  const handleResetOverrides = useCallback(() => {
    setOverrides(null);
    saveStoredOverrides(null);
    showToast(
      'Defaults Restored',
      'Portfolio reset to default settings with automatic semester progression.'
    );
  }, [showToast]);

  const scrollToSection = useCallback((sectionId) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  // Global Ctrl+K / Cmd+K shortcut for Quick Command Palette
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleExternalAction = useCallback(
    (url, label) => {
      if (isPlaceholderValue(url)) {
        showToast(`${label}`, `${label} link will be available here soon.`);
        return;
      }

      if (url.startsWith('mailto:')) {
        window.location.href = url;
        return;
      }

      window.open(url, '_blank', 'noopener,noreferrer');
    },
    [showToast]
  );

  const handleDownloadCV = useCallback(() => {
    if (isPlaceholderValue(personalInfo.cvUrl)) {
      showToast(
        'CV Coming Soon',
        'My updated CV will be available for download here shortly. Feel free to contact me via email in the meantime!'
      );
      return;
    }

    const link = document.createElement('a');
    link.href = personalInfo.cvUrl;
    link.download = `${personalInfo.fullName.replace(/\s+/g, '_')}_CV.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [personalInfo.cvUrl, personalInfo.fullName, showToast]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <BackgroundLayers />

        <AnimatePresence mode="wait">
          {!introComplete ? (
            <IntroSplash
              key="intro-splash"
              fullName={personalInfo.fullName}
              subtitle={personalInfo.identity}
              location={personalInfo.location}
              onComplete={() => setIntroComplete(true)}
            />
          ) : (
            <motion.div
              key="portfolio-content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <Navbar
                personalInfo={personalInfo}
                activeId={activeId}
                onDownloadCV={handleDownloadCV}
                onOpenPalette={() => setPaletteOpen(true)}
                onOpenCustomizer={() => setCustomizerOpen(true)}
                theme={theme}
                onToggleTheme={toggleTheme}
              />

              <main>
                <Hero
                  personalInfo={personalInfo}
                  onExternalAction={handleExternalAction}
                  onDownloadCV={handleDownloadCV}
                  onNavigate={scrollToSection}
                />
                <About aboutData={aboutData} personalInfo={personalInfo} />
                <Academics academicData={academicData} />
                <Skills skillCategories={skillCategories} />
                <FeaturedProject
                  featuredProject={featuredProject}
                  onExternalAction={handleExternalAction}
                />
                <SampleProjects
                  sampleProjects={sampleProjects}
                  onExternalAction={handleExternalAction}
                />
                <Achievements
                  achievementsSummary={achievementsSummary}
                  certificateShowcase={certificateShowcase}
                />
                <Contact
                  personalInfo={personalInfo}
                  onExternalAction={handleExternalAction}
                  onDownloadCV={handleDownloadCV}
                  onNotify={showToast}
                />
              </main>

              <Footer personalInfo={personalInfo} onExternalAction={handleExternalAction} />
            </motion.div>
          )}
        </AnimatePresence>

        <CommandPalette
          personalInfo={personalInfo}
          isOpen={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          onOpenCustomizer={() => setCustomizerOpen(true)}
          onExternalAction={handleExternalAction}
          onDownloadCV={handleDownloadCV}
          onNotify={showToast}
        />

        <PortfolioCustomizer
          isOpen={customizerOpen}
          onClose={() => setCustomizerOpen(false)}
          resolvedData={resolvedData}
          overrides={overrides}
          onSaveOverrides={handleSaveOverrides}
          onResetOverrides={handleResetOverrides}
          onPreviewDateChange={setPreviewDate}
          previewDate={previewDate}
          onNotify={showToast}
        />

        {toast && (
          <div className="toast-banner" role="status" aria-live="polite">
            <Info size={19} className="toast-icon" />
            <div className="toast-body">
              <div className="toast-title">{toast.title}</div>
              <div>{toast.message}</div>
            </div>
            <button
              type="button"
              className="toast-close"
              onClick={() => setToast(null)}
              aria-label="Dismiss notification"
            >
              <X size={16} />
            </button>
          </div>
        )}
      </div>
    </MotionConfig>
  );
}

export default App;
