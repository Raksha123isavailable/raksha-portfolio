import React, { useEffect, useState } from 'react';
import {
  CalendarClock,
  Check,
  Copy,
  Download,
  FolderKanban,
  GraduationCap,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import './PortfolioCustomizer.css';

const editorTabs = [
  { id: 'semester', label: 'Auto Semester & Grades', icon: GraduationCap },
  { id: 'profile', label: 'Profile, Bio & Links', icon: User },
  { id: 'content', label: 'Projects, Skills & Export', icon: FolderKanban },
];

export function PortfolioCustomizer({
  isOpen,
  onClose,
  resolvedData,
  overrides,
  onSaveOverrides,
  onResetOverrides,
  onPreviewDateChange,
  previewDate,
  onNotify,
}) {
  const [activeSubTab, setActiveSubTab] = useState('semester');
  const [copiedJson, setCopiedJson] = useState(false);

  const [draft, setDraft] = useState(() => ({
    bimSchedule: { ...resolvedData.bimSchedule },
    personalInfo: { ...resolvedData.personalInfo },
    aboutParagraph0: resolvedData.aboutData.paragraphs[0] || '',
    aboutParagraph1: resolvedData.aboutData.paragraphs[1] || '',
    semesterResults: { ...(overrides?.semesterResults || {}) },
    sampleProjects: resolvedData.sampleProjects.map((p) => ({ ...p })),
    extraSkillsText: (overrides?.extraSkills || []).join(', '),
    extraAchievementTitle: '',
    extraAchievementIssuer: '',
    extraAchievementDate: '',
  }));

  useEffect(() => {
    if (!isOpen) return undefined;
    setDraft({
      bimSchedule: { ...resolvedData.bimSchedule },
      personalInfo: { ...resolvedData.personalInfo },
      aboutParagraph0: resolvedData.aboutData.paragraphs[0] || '',
      aboutParagraph1: resolvedData.aboutData.paragraphs[1] || '',
      semesterResults: { ...(overrides?.semesterResults || {}) },
      sampleProjects: resolvedData.sampleProjects.map((p) => ({ ...p })),
      extraSkillsText: (overrides?.extraSkills || []).join(', '),
      extraAchievementTitle: '',
      extraAchievementIssuer: '',
      extraAchievementDate: '',
    });

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose, overrides, resolvedData]);

  if (!isOpen) return null;

  const { semesterState } = resolvedData;

  const handleScheduleChange = (patch) => {
    const nextSchedule = { ...draft.bimSchedule, ...patch };
    setDraft((prev) => ({ ...prev, bimSchedule: nextSchedule }));
    onSaveOverrides({
      ...(overrides || {}),
      bimSchedule: nextSchedule,
    });
  };

  const handleApplyAll = (e) => {
    e.preventDefault();
    const extraSkills = draft.extraSkillsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const existingExtraAchievements = Array.isArray(overrides?.extraAchievements)
      ? overrides.extraAchievements
      : [];

    const nextExtraAchievements = draft.extraAchievementTitle.trim()
      ? [
          ...existingExtraAchievements,
          {
            id: `custom-ach-${Date.now()}`,
            category: 'Certification / Activity',
            title: draft.extraAchievementTitle.trim(),
            issuer: draft.extraAchievementIssuer.trim() || 'Added in Portfolio Studio',
            date: draft.extraAchievementDate.trim() || '2026',
            description: 'Added via flexible portfolio customizer.',
            highlight: false,
          },
        ]
      : existingExtraAchievements;

    const nextOverrides = {
      ...(overrides || {}),
      bimSchedule: draft.bimSchedule,
      personalInfo: {
        fullName: draft.personalInfo.fullName,
        identity: draft.personalInfo.identity,
        availabilityBadge: draft.personalInfo.availabilityBadge,
        heroHeadline: draft.personalInfo.heroHeadline,
        heroHighlight: draft.personalInfo.heroHighlight,
        email: draft.personalInfo.email,
        github: draft.personalInfo.github,
        githubUsername: draft.personalInfo.githubUsername,
        linkedin: draft.personalInfo.linkedin,
        linkedinName: draft.personalInfo.linkedinName,
        cvUrl: draft.personalInfo.cvUrl,
      },
      aboutParagraphs: [draft.aboutParagraph0, draft.aboutParagraph1].filter((p) => p.trim()),
      semesterResults: draft.semesterResults,
      sampleProjects: draft.sampleProjects,
      extraSkills,
      extraAchievements: nextExtraAchievements,
    };

    onSaveOverrides(nextOverrides);
    onNotify('Portfolio Updated', 'Your changes and semester settings are saved and live.');
    onClose();
  };

  const handleCopyConfig = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(overrides || {}, null, 2));
      setCopiedJson(true);
      setTimeout(() => setCopiedJson(false), 2000);
      onNotify('Config Copied', 'Custom configuration JSON copied to clipboard.');
    } catch {
      onNotify('Export Tip', 'Use Download JSON to save your custom settings file.');
    }
  };

  const handleDownloadConfig = () => {
    const blob = new Blob([JSON.stringify(overrides || {}, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'raksha-portfolio-config.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const simulateFutureMonths = (monthsToAdd) => {
    const base = new Date(`${draft.bimSchedule.baseDate || '2026-12-01'}T12:00:00`);
    base.setMonth(base.getMonth() + monthsToAdd);
    handleScheduleChange({ manualSemester: null, autoAdvance: true });
    onPreviewDateChange(base);
  };

  return (
    <div
      className="customizer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio Customizer & Auto Semester Settings"
      onClick={onClose}
    >
      <div className="customizer-modal" onClick={(e) => e.stopPropagation()}>
        <div className="customizer-header">
          <div className="customizer-title-group">
            <span className="customizer-badge">
              <SlidersHorizontal size={15} />
              <span>Portfolio Studio</span>
            </span>
            <h3>Flexible Semester &amp; Content Editor</h3>
          </div>

          <button
            type="button"
            className="customizer-close-btn"
            onClick={onClose}
            aria-label="Close Portfolio Studio"
          >
            <X size={19} />
          </button>
        </div>

        <div className="customizer-live-banner">
          <div>
            <strong>Active Semester Display: {semesterState.fullLabel}</strong>
            <p>
              {semesterState.mode === 'auto'
                ? semesterState.nextAdvanceDate
                  ? `Auto-advances every ${draft.bimSchedule.monthsPerSemester} months • Next automatic update: ${semesterState.nextAdvanceDate}`
                  : 'Final BIM stage reached under automatic progression'
                : 'Pinned manually — switch to Auto Schedule anytime to advance by date'}
            </p>
          </div>
          <span className="live-mode-pill">
            {semesterState.mode === 'auto' ? 'Auto Schedule' : 'Manual Pin'}
          </span>
        </div>

        <div className="customizer-tabs" role="tablist" aria-label="Editor categories">
          {editorTabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeSubTab === tab.id}
                className={`customizer-tab-btn ${activeSubTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveSubTab(tab.id)}
              >
                <Icon size={15} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <form className="customizer-body" onSubmit={handleApplyAll}>
          {activeSubTab === 'semester' && (
            <div className="customizer-section">
              <div className="studio-card">
                <div className="studio-card-head">
                  <CalendarClock size={16} />
                  <h4>Semester Mode (Auto 5th &rarr; 6th &rarr; 7th &rarr; 8th)</h4>
                </div>
                <p className="studio-hint">
                  Choose <strong>Automatic Schedule</strong> so your portfolio upgrades to 6th,
                  7th, and 8th semester on schedule, or pin any semester directly.
                </p>

                <div className="semester-chip-row">
                  <button
                    type="button"
                    className={`sem-choice-btn ${
                      draft.bimSchedule.manualSemester === null ? 'active' : ''
                    }`}
                    onClick={() => {
                      onPreviewDateChange(new Date());
                      handleScheduleChange({ manualSemester: null, autoAdvance: true });
                    }}
                  >
                    <Sparkles size={13} />
                    <span>Auto Schedule</span>
                  </button>
                  {[5, 6, 7, 8].map((sem) => (
                    <button
                      key={sem}
                      type="button"
                      className={`sem-choice-btn ${
                        draft.bimSchedule.manualSemester === sem ? 'active' : ''
                      }`}
                      onClick={() => handleScheduleChange({ manualSemester: sem })}
                    >
                      Pin {sem}th Sem
                    </button>
                  ))}
                  <button
                    type="button"
                    className={`sem-choice-btn ${
                      draft.bimSchedule.manualSemester === 'graduated' ? 'active' : ''
                    }`}
                    onClick={() => handleScheduleChange({ manualSemester: 'graduated' })}
                  >
                    BIM Graduate
                  </button>
                </div>

                <div className="studio-grid-two">
                  <label className="studio-field">
                    <span>Base Start Date (5th Sem)</span>
                    <input
                      type="date"
                      value={draft.bimSchedule.baseDate || '2026-12-01'}
                      onChange={(e) => handleScheduleChange({ baseDate: e.target.value })}
                    />
                  </label>
                  <label className="studio-field">
                    <span>Months per Semester</span>
                    <input
                      type="number"
                      min={3}
                      max={12}
                      value={draft.bimSchedule.monthsPerSemester || 6}
                      onChange={(e) =>
                        handleScheduleChange({ monthsPerSemester: Number(e.target.value) || 6 })
                      }
                    />
                  </label>
                </div>

                <div className="preview-sim-bar">
                  <span>Test auto-advance preview:</span>
                  <button type="button" onClick={() => onPreviewDateChange(new Date())}>
                    Today
                  </button>
                  <button type="button" onClick={() => simulateFutureMonths(6)}>
                    +6 mo (6th Sem)
                  </button>
                  <button type="button" onClick={() => simulateFutureMonths(12)}>
                    +12 mo (7th Sem)
                  </button>
                  <button type="button" onClick={() => simulateFutureMonths(18)}>
                    +18 mo (8th Sem)
                  </button>
                  <small>Simulated date: {previewDate.toLocaleDateString()}</small>
                </div>
              </div>

              <div className="studio-card">
                <h4>1st – 8th Semester Results &amp; Status Notes</h4>
                <div className="sem-results-editor">
                  {resolvedData.academicData.semesterRecords.map((rec) => (
                    <label key={rec.semester} className="studio-field compact">
                      <span>
                        {rec.shortName} ({rec.status})
                      </span>
                      <input
                        type="text"
                        value={draft.semesterResults[rec.semester]?.result ?? rec.result}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            semesterResults: {
                              ...prev.semesterResults,
                              [rec.semester]: {
                                ...(prev.semesterResults[rec.semester] || {}),
                                result: e.target.value,
                              },
                            },
                          }))
                        }
                        placeholder="e.g., 3.85 SGPA or Completed"
                      />
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeSubTab === 'profile' && (
            <div className="customizer-section">
              <div className="studio-grid-two">
                <label className="studio-field">
                  <span>Full Name</span>
                  <input
                    type="text"
                    value={draft.personalInfo.fullName}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        personalInfo: { ...prev.personalInfo, fullName: e.target.value },
                      }))
                    }
                  />
                </label>

                <label className="studio-field">
                  <span>Availability / Location Badge</span>
                  <input
                    type="text"
                    value={draft.personalInfo.availabilityBadge || ''}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        personalInfo: { ...prev.personalInfo, availabilityBadge: e.target.value },
                      }))
                    }
                  />
                </label>

                <label className="studio-field">
                  <span>Hero Headline Line 1</span>
                  <input
                    type="text"
                    value={draft.personalInfo.heroHeadline}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        personalInfo: { ...prev.personalInfo, heroHeadline: e.target.value },
                      }))
                    }
                  />
                </label>

                <label className="studio-field">
                  <span>Hero Headline Highlight</span>
                  <input
                    type="text"
                    value={draft.personalInfo.heroHighlight}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        personalInfo: { ...prev.personalInfo, heroHighlight: e.target.value },
                      }))
                    }
                  />
                </label>

                <label className="studio-field">
                  <span>Email</span>
                  <input
                    type="email"
                    value={draft.personalInfo.email}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        personalInfo: { ...prev.personalInfo, email: e.target.value },
                      }))
                    }
                  />
                </label>

                <label className="studio-field">
                  <span>GitHub URL</span>
                  <input
                    type="url"
                    value={draft.personalInfo.github}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        personalInfo: { ...prev.personalInfo, github: e.target.value },
                      }))
                    }
                  />
                </label>

                <label className="studio-field">
                  <span>LinkedIn URL</span>
                  <input
                    type="url"
                    placeholder="https://www.linkedin.com/in/..."
                    value={draft.personalInfo.linkedin}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        personalInfo: { ...prev.personalInfo, linkedin: e.target.value },
                      }))
                    }
                  />
                </label>

                <label className="studio-field">
                  <span>CV PDF Path or URL</span>
                  <input
                    type="text"
                    placeholder="/assets/cv.pdf"
                    value={draft.personalInfo.cvUrl}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        personalInfo: { ...prev.personalInfo, cvUrl: e.target.value },
                      }))
                    }
                  />
                </label>
              </div>

              <label className="studio-field">
                <span>About Paragraph 1 (Tip: keep {'{semesterHyphen}'} to auto-update!)</span>
                <textarea
                  rows={2}
                  value={draft.aboutParagraph0}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, aboutParagraph0: e.target.value }))
                  }
                />
              </label>

              <label className="studio-field">
                <span>About Paragraph 2</span>
                <textarea
                  rows={2}
                  value={draft.aboutParagraph1}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, aboutParagraph1: e.target.value }))
                  }
                />
              </label>
            </div>
          )}

          {activeSubTab === 'content' && (
            <div className="customizer-section">
              <div className="studio-card">
                <h4>Additional Skills (comma-separated)</h4>
                <label className="studio-field">
                  <span>Add new technologies into Other Technical Skills</span>
                  <input
                    type="text"
                    placeholder="e.g., TypeScript, Tailwind CSS, FastAPI, Docker"
                    value={draft.extraSkillsText}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, extraSkillsText: e.target.value }))
                    }
                  />
                </label>
              </div>

              <div className="studio-card">
                <h4>Edit Additional Project Slots</h4>
                {draft.sampleProjects.map((proj, idx) => (
                  <div key={proj.id} className="project-edit-box">
                    <strong>Project Slot 0{idx + 1}</strong>
                    <div className="studio-grid-two">
                      <label className="studio-field">
                        <span>Title</span>
                        <input
                          type="text"
                          value={proj.title}
                          onChange={(e) => {
                            const updated = [...draft.sampleProjects];
                            updated[idx] = { ...updated[idx], title: e.target.value };
                            setDraft((prev) => ({ ...prev, sampleProjects: updated }));
                          }}
                        />
                      </label>
                      <label className="studio-field">
                        <span>Technologies (comma-separated)</span>
                        <input
                          type="text"
                          value={proj.technologies.join(', ')}
                          onChange={(e) => {
                            const updated = [...draft.sampleProjects];
                            updated[idx] = {
                              ...updated[idx],
                              technologies: e.target.value
                                .split(',')
                                .map((t) => t.trim())
                                .filter(Boolean),
                            };
                            setDraft((prev) => ({ ...prev, sampleProjects: updated }));
                          }}
                        />
                      </label>
                      <label className="studio-field">
                        <span>GitHub URL</span>
                        <input
                          type="text"
                          value={proj.githubUrl}
                          onChange={(e) => {
                            const updated = [...draft.sampleProjects];
                            updated[idx] = { ...updated[idx], githubUrl: e.target.value };
                            setDraft((prev) => ({ ...prev, sampleProjects: updated }));
                          }}
                        />
                      </label>
                      <label className="studio-field">
                        <span>Live Demo URL</span>
                        <input
                          type="text"
                          value={proj.demoUrl}
                          onChange={(e) => {
                            const updated = [...draft.sampleProjects];
                            updated[idx] = { ...updated[idx], demoUrl: e.target.value };
                            setDraft((prev) => ({ ...prev, sampleProjects: updated }));
                          }}
                        />
                      </label>
                    </div>
                    <label className="studio-field">
                      <span>Description</span>
                      <textarea
                        rows={2}
                        value={proj.description}
                        onChange={(e) => {
                          const updated = [...draft.sampleProjects];
                          updated[idx] = { ...updated[idx], description: e.target.value };
                          setDraft((prev) => ({ ...prev, sampleProjects: updated }));
                        }}
                      />
                    </label>
                  </div>
                ))}
              </div>

              <div className="studio-card">
                <h4>Quick Add Achievement / Certification</h4>
                <div className="studio-grid-three">
                  <label className="studio-field">
                    <span>Title</span>
                    <input
                      type="text"
                      placeholder="e.g., AWS Cloud Workshop"
                      value={draft.extraAchievementTitle}
                      onChange={(e) =>
                        setDraft((prev) => ({ ...prev, extraAchievementTitle: e.target.value }))
                      }
                    />
                  </label>
                  <label className="studio-field">
                    <span>Issuer / Event</span>
                    <input
                      type="text"
                      placeholder="Organization name"
                      value={draft.extraAchievementIssuer}
                      onChange={(e) =>
                        setDraft((prev) => ({ ...prev, extraAchievementIssuer: e.target.value }))
                      }
                    />
                  </label>
                  <label className="studio-field">
                    <span>Year / Date</span>
                    <input
                      type="text"
                      placeholder="2027"
                      value={draft.extraAchievementDate}
                      onChange={(e) =>
                        setDraft((prev) => ({ ...prev, extraAchievementDate: e.target.value }))
                      }
                    />
                  </label>
                </div>
              </div>
            </div>
          )}

          <div className="customizer-footer">
            <div className="customizer-export-actions">
              <button
                type="button"
                className="studio-util-btn"
                onClick={handleCopyConfig}
                title="Copy JSON config"
              >
                {copiedJson ? <Check size={14} /> : <Copy size={14} />}
                <span>{copiedJson ? 'Copied JSON' : 'Copy Config'}</span>
              </button>
              <button
                type="button"
                className="studio-util-btn"
                onClick={handleDownloadConfig}
                title="Download JSON backup"
              >
                <Download size={14} />
                <span>Download JSON</span>
              </button>
              <button
                type="button"
                className="studio-util-btn danger"
                onClick={() => {
                  onPreviewDateChange(new Date());
                  onResetOverrides();
                }}
              >
                <RotateCcw size={14} />
                <span>Reset Defaults</span>
              </button>
            </div>

            <button type="submit" className="btn btn-primary">
              Save &amp; Apply Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
