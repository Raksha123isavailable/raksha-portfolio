import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Info, X } from 'lucide-react';
import { isPlaceholderValue, navLinks, portfolioDefaults } from './data/portfolioData';
import {
  loadStoredOverrides,
  resolvePortfolioData,
  saveStoredOverrides,
} from './utils/portfolioEngine';
import { BackgroundLayers } from './components/BackgroundLayers';
import { CommandPalette } from './components/CommandPalette';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Academics } from './components/Academics';
import { Skills } from './components/Skills';
import { FeaturedProject } from './components/FeaturedProject';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { PortfolioCustomizer } from './components/PortfolioCustomizer';

export function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [toast, setToast] = useState(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [customizerOpen, setCustomizerOpen] = useState(false);
  const [theme, setTheme] = useState('dark');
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
    showToast('Defaults Restored', 'Portfolio reset to default settings with automatic semester progression.');
  }, [showToast]);

  const navigateTo = useCallback((tabId) => {
    const exists = navLinks.some((link) => link.id === tabId);
    if (exists) {
      setActiveTab(tabId);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const currentIndex = navLinks.findIndex((link) => link.id === activeTab);

  const goPrev = useCallback(() => {
    const prevIdx = (currentIndex - 1 + navLinks.length) % navLinks.length;
    navigateTo(navLinks[prevIdx].id);
  }, [currentIndex, navigateTo]);

  const goNext = useCallback(() => {
    const nextIdx = (currentIndex + 1) % navLinks.length;
    navigateTo(navLinks[nextIdx].id);
  }, [currentIndex, navigateTo]);

  // Global Ctrl+K shortcut & Left/Right arrow tab navigation
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
        return;
      }

      const tag = document.activeElement?.tagName;
      const isModalOpen = Boolean(document.querySelector('[role="dialog"]'));
      const isTabFocused = document.activeElement?.getAttribute('role') === 'tab';
      if (
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        paletteOpen ||
        customizerOpen ||
        isModalOpen ||
        isTabFocused
      ) {
        return;
      }

      if (e.key === 'ArrowRight') {
        goNext();
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev, paletteOpen, customizerOpen]);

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

  const renderActiveView = () => {
    switch (activeTab) {
      case 'home':
        return (
          <Hero
            personalInfo={personalInfo}
            onExternalAction={handleExternalAction}
            onDownloadCV={handleDownloadCV}
            onNavigate={navigateTo}
          />
        );
      case 'about':
        return <About aboutData={aboutData} personalInfo={personalInfo} />;
      case 'academics':
        return <Academics academicData={academicData} />;
      case 'skills':
        return <Skills skillCategories={skillCategories} />;
      case 'featured-project':
        return (
          <FeaturedProject
            featuredProject={featuredProject}
            sampleProjects={sampleProjects}
            onExternalAction={handleExternalAction}
          />
        );
      case 'achievements':
        return (
          <Achievements
            achievementsSummary={achievementsSummary}
            certificateShowcase={certificateShowcase}
          />
        );
      case 'contact':
        return (
          <Contact
            personalInfo={personalInfo}
            onExternalAction={handleExternalAction}
            onDownloadCV={handleDownloadCV}
            onNotify={showToast}
          />
        );
      default:
        return (
          <Hero
            personalInfo={personalInfo}
            onExternalAction={handleExternalAction}
            onDownloadCV={handleDownloadCV}
            onNavigate={navigateTo}
          />
        );
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <BackgroundLayers />

        <Navbar
          personalInfo={personalInfo}
          activeId={activeTab}
          onNavigate={navigateTo}
          onDownloadCV={handleDownloadCV}
          onOpenPalette={() => setPaletteOpen(true)}
          onOpenCustomizer={() => setCustomizerOpen(true)}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <main className="viewport-stage">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              className="view-panel"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              {renderActiveView()}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Bottom No-Scroll Page Switcher Dock */}
        <nav className="page-dock" aria-label="Switch portfolio page">
          <button
            type="button"
            className="dock-arrow-btn"
            onClick={goPrev}
            aria-label="Previous page"
            title="Previous page"
          >
            <ChevronLeft size={16} />
          </button>

          <div className="dock-pills" role="tablist" aria-label="Portfolio sections">
            {navLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                role="tab"
                aria-selected={activeTab === link.id}
                className={`dock-pill ${activeTab === link.id ? 'active' : ''}`}
                onClick={() => navigateTo(link.id)}
              >
                {link.label}
              </button>
            ))}
          </div>

          <span className="dock-counter">
            {currentIndex + 1} / {navLinks.length} • {navLinks[currentIndex]?.label}
          </span>

          <button
            type="button"
            className="dock-arrow-btn"
            onClick={goNext}
            aria-label="Next page"
            title="Next page"
          >
            <ChevronRight size={16} />
          </button>
        </nav>

        <CommandPalette
          personalInfo={personalInfo}
          isOpen={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          onNavigate={navigateTo}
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
