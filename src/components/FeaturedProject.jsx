import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertCircle,
  Camera,
  CheckCircle2,
  ClipboardList,
  Code,
  Compass,
  Database,
  ExternalLink,
  FolderGit2,
  FolderKanban,
  Github,
  Layers,
  ListChecks,
  Monitor,
  PlusCircle,
  Rocket,
  Server,
  ShieldCheck,
  Target,
  Wrench,
} from 'lucide-react';
import {
  featuredProject as defaultFeaturedProject,
  sampleProjects as defaultSampleProjects,
} from '../data/portfolioData';
import { TechIcon } from './TechIcon';
import { Tilt3DCard } from './Tilt3DCard';
import './FeaturedProject.css';

const initialDemoIssues = [
  {
    id: 1,
    category: 'Drainage Issue',
    title: 'Drainage blockage near main ward lane',
    status: 'In Progress',
    assignee: 'Supervisor A • Field Team',
  },
  {
    id: 2,
    category: 'Damaged Road',
    title: 'Damaged road surface near campus junction',
    status: 'Pending',
    assignee: 'Unassigned',
  },
  {
    id: 3,
    category: 'Garbage Accumulation',
    title: 'Overflowing waste bin at community park',
    status: 'Resolved',
    assignee: 'Cleaner / Worker Team',
  },
];

const projectSubTabs = [
  { id: 'overview', label: 'Overview & Architecture' },
  { id: 'demo', label: 'Interactive Demo' },
  { id: 'features', label: 'Objectives & 11 Features' },
  { id: 'more', label: 'More Sample Projects' },
];

function SystemInterfacePreview({
  shot,
  issues,
  newCategory,
  setNewCategory,
  newTitle,
  setNewTitle,
  onAddIssue,
  onAdvanceStatus,
}) {
  const pendingCount = issues.filter((i) => i.status === 'Pending').length;
  const activeCount = issues.filter((i) => i.status === 'In Progress').length;
  const resolvedCount = issues.filter((i) => i.status === 'Resolved').length;

  const getStatusClass = (status) => {
    if (status === 'Resolved') return 'completed';
    if (status === 'In Progress') return 'in-progress';
    return 'pending';
  };

  if (shot.id === 'citizen-portal') {
    return (
      <div className="preview-ui-grid">
        <form className="preview-panel" onSubmit={onAddIssue}>
          <div className="preview-panel-head">
            <span className="preview-title">Report Community Issue</span>
            <span className="preview-pill sky">Interactive Citizen Form</span>
          </div>

          <div className="preview-form-rows">
            <label className="preview-input-label">
              <span>Category</span>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                className="preview-select"
              >
                <option value="Garbage Accumulation">Garbage Accumulation</option>
                <option value="Damaged Road">Damaged Road</option>
                <option value="Drainage Issue">Drainage Issue</option>
                <option value="Water Supply">Water Supply</option>
                <option value="Public Infrastructure">Public Infrastructure</option>
              </select>
            </label>

            <label className="preview-input-label">
              <span>Issue Description</span>
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g., Water pipe leakage near street corner"
                className="preview-input"
              />
            </label>

            <div className="preview-field">
              <span>Photograph Evidence</span>
              <strong className="preview-attach">
                <Camera size={13} /> Ready to attach issue photo
              </strong>
            </div>

            <button type="submit" className="preview-submit-btn">
              <PlusCircle size={15} />
              <span>Test Report Submission</span>
            </button>
          </div>
        </form>

        <div className="preview-panel">
          <div className="preview-panel-head">
            <span className="preview-title">Live Complaint Status Feed</span>
            <span className="preview-pill">{issues.length} Reports</span>
          </div>
          <div className="preview-list">
            {issues.map((issue) => (
              <div key={issue.id} className="preview-list-item">
                <div className="preview-item-text">
                  <strong>{issue.title}</strong>
                  <small>{issue.category}</small>
                </div>
                <em className={`status-tag ${getStatusClass(issue.status)}`}>{issue.status}</em>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (shot.id === 'admin-dashboard') {
    return (
      <div className="preview-ui-stack">
        <div className="preview-stats-row">
          <div className="preview-stat-box">
            <span>Pending Issues</span>
            <strong>{pendingCount}</strong>
          </div>
          <div className="preview-stat-box">
            <span>Assigned / Active</span>
            <strong>{activeCount}</strong>
          </div>
          <div className="preview-stat-box">
            <span>Completed Issues</span>
            <strong>{resolvedCount}</strong>
          </div>
        </div>

        <div className="preview-panel">
          <div className="preview-panel-head">
            <span className="preview-title">
              <ShieldCheck size={15} /> Admin Complaint Assignment
            </span>
            <span className="preview-pill purple">Click status to simulate</span>
          </div>
          <div className="preview-list">
            {issues.map((issue) => (
              <div key={issue.id} className="preview-list-item">
                <div className="preview-item-text">
                  <strong>{issue.title}</strong>
                  <small>
                    {issue.category} • {issue.assignee}
                  </small>
                </div>
                <button
                  type="button"
                  className={`status-action-btn ${getStatusClass(issue.status)}`}
                  onClick={() => onAdvanceStatus(issue.id)}
                  title="Click to cycle complaint status"
                >
                  {issue.status}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="preview-ui-grid">
      <div className="preview-panel">
        <div className="preview-panel-head">
          <span className="preview-title">
            <ClipboardList size={15} /> Supervisor Dashboard
          </span>
          <span className="preview-pill purple">Supervisor</span>
        </div>
        <div className="preview-list">
          {issues.slice(0, 3).map((issue) => (
            <div key={issue.id} className="preview-list-item">
              <div className="preview-item-text">
                <strong>{issue.title}</strong>
                <small>{issue.assignee}</small>
              </div>
              <em className={`status-tag ${getStatusClass(issue.status)}`}>{issue.status}</em>
            </div>
          ))}
        </div>
      </div>

      <div className="preview-panel">
        <div className="preview-panel-head">
          <span className="preview-title">
            <Wrench size={15} /> Cleaner / Worker Dashboard
          </span>
          <span className="preview-pill sky">Field Team</span>
        </div>
        <div className="preview-list">
          {issues.map((issue) => (
            <div key={issue.id} className="preview-list-item">
              <div className="preview-item-text">
                <strong>{issue.title}</strong>
                <small>Tap status to update field progress</small>
              </div>
              <button
                type="button"
                className={`status-action-btn ${getStatusClass(issue.status)}`}
                onClick={() => onAdvanceStatus(issue.id)}
              >
                {issue.status}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function FeaturedProject({
  featuredProject = defaultFeaturedProject,
  sampleProjects = defaultSampleProjects,
  onExternalAction,
}) {
  const [subTab, setSubTab] = useState('overview');
  const [activeShotIndex, setActiveShotIndex] = useState(0);
  const [demoIssues, setDemoIssues] = useState(initialDemoIssues);
  const [newCategory, setNewCategory] = useState('Water Supply');
  const [newTitle, setNewTitle] = useState('');
  const activeShot = featuredProject.screenshots[activeShotIndex];

  const handleAddIssue = (e) => {
    e.preventDefault();
    const cleaned = newTitle.trim() || `${newCategory} report submitted via Citizen Portal`;
    setDemoIssues((prev) => [
      {
        id: Date.now(),
        category: newCategory,
        title: cleaned,
        status: 'Pending',
        assignee: 'Awaiting Assignment',
      },
      ...prev.slice(0, 3),
    ]);
    setNewTitle('');
  };

  const handleAdvanceStatus = (id) => {
    setDemoIssues((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        if (item.status === 'Pending') {
          return { ...item, status: 'In Progress', assignee: 'Supervisor • Field Team' };
        }
        if (item.status === 'In Progress') {
          return { ...item, status: 'Resolved', assignee: 'Completed by Worker' };
        }
        return { ...item, status: 'Pending', assignee: 'Reopened for Review' };
      })
    );
  };

  return (
    <section id="featured-project" className="section">
      <div className="container">
        <div className="section-header compact-header">
          <span className="section-kicker">
            <FolderGit2 size={14} />
            <span>04 / {featuredProject.badge}</span>
          </span>
          <h2 className="section-title">
            Featured Project:{' '}
            <span className="gradient-text">{featuredProject.title}</span>
          </h2>
          <p className="section-subtitle">{featuredProject.subtitle}</p>
        </div>

        <div className="featured-shell card">
          {/* Top Bar + Sub-Tab Controls */}
          <div className="featured-top-bar">
            <div className="project-subtabs" role="tablist" aria-label="Project sections">
              {projectSubTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={subTab === tab.id}
                  className={`project-subtab-btn ${subTab === tab.id ? 'active' : ''}`}
                  onClick={() => setSubTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onExternalAction(featuredProject.githubUrl, 'GitHub Profile')}
            >
              <Github size={16} />
              <span>View on GitHub</span>
            </button>
          </div>

          <AnimatePresence mode="wait">
            {subTab === 'overview' && (
              <motion.div
                key="overview"
                className="project-subpanel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
              >
                <div className="featured-tech-row">
                  {featuredProject.techStack.map((tech) => (
                    <div key={tech.name} className="featured-tech-chip">
                      <TechIcon iconKey={tech.iconKey} size={18} />
                      <span>
                        <small>{tech.layer}:</small> {tech.name}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="featured-two-col">
                  <div className="featured-block">
                    <h3 className="block-heading">
                      <Layers size={18} />
                      <span>Project Overview</span>
                    </h3>
                    <p>{featuredProject.overview}</p>
                  </div>

                  <div className="featured-block problem-block">
                    <h3 className="block-heading">
                      <AlertCircle size={18} />
                      <span>Problem Statement</span>
                    </h3>
                    <p>{featuredProject.problemStatement}</p>
                  </div>
                </div>

                <div className="arch-pipeline">
                  <Tilt3DCard className="arch-node" maxTilt={8}>
                    <span className="arch-icon">
                      <Monitor size={18} />
                    </span>
                    <div>
                      <small>Tier 1 • Client UI</small>
                      <strong>React.js Frontend</strong>
                      <span>Citizen &amp; Role Dashboards</span>
                    </div>
                  </Tilt3DCard>

                  <div className="arch-connector" aria-hidden="true">
                    <span className="arch-pulse" />
                  </div>

                  <Tilt3DCard className="arch-node" maxTilt={8}>
                    <span className="arch-icon purple">
                      <Server size={18} />
                    </span>
                    <div>
                      <small>Tier 2 • Business Logic</small>
                      <strong>Python Backend</strong>
                      <span>Auth, Routing &amp; Assignment</span>
                    </div>
                  </Tilt3DCard>

                  <div className="arch-connector" aria-hidden="true">
                    <span className="arch-pulse delay" />
                  </div>

                  <Tilt3DCard className="arch-node" maxTilt={8}>
                    <span className="arch-icon emerald">
                      <Database size={18} />
                    </span>
                    <div>
                      <small>Tier 3 • Persistence</small>
                      <strong>SQLite Database</strong>
                      <span>Issues, Photos &amp; Status Logs</span>
                    </div>
                  </Tilt3DCard>
                </div>
              </motion.div>
            )}

            {subTab === 'demo' && (
              <motion.div
                key="demo"
                className="project-subpanel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
              >
                <div className="screenshots-section">
                  <div className="screenshots-header">
                    <div>
                      <h3 className="block-heading">
                        <Monitor size={18} />
                        <span>Interactive System Workflow Preview</span>
                      </h3>
                      <p className="screenshots-hint">
                        Test reporting an issue in Citizen View, then switch tabs to watch Admin
                        stats and Operations queues update live.
                      </p>
                    </div>

                    <div className="screenshot-tabs" role="tablist" aria-label="System role views">
                      {featuredProject.screenshots.map((shot, idx) => (
                        <button
                          key={shot.id}
                          type="button"
                          role="tab"
                          aria-selected={activeShotIndex === idx}
                          className={`shot-tab ${activeShotIndex === idx ? 'active' : ''}`}
                          onClick={() => setActiveShotIndex(idx)}
                        >
                          {shot.roleTag}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="screenshot-stage">
                    <div className="screenshot-placeholder">
                      <div className="mock-browser-bar">
                        <span className="dot red" />
                        <span className="dot yellow" />
                        <span className="dot green" />
                        <span className="mock-url">
                          community-issue-tracker / {activeShot.id}
                        </span>
                        <span className="mock-preview-tag">Interactive Demo Simulation</span>
                      </div>
                      <div className="mock-interactive-body">
                        <SystemInterfacePreview
                          shot={activeShot}
                          issues={demoIssues}
                          newCategory={newCategory}
                          setNewCategory={setNewCategory}
                          newTitle={newTitle}
                          setNewTitle={setNewTitle}
                          onAddIssue={handleAddIssue}
                          onAdvanceStatus={handleAdvanceStatus}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {subTab === 'features' && (
              <motion.div
                key="features"
                className="project-subpanel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
              >
                <div className="featured-details-grid">
                  <div className="featured-panel">
                    <h3 className="block-heading">
                      <Target size={18} />
                      <span>Project Objectives</span>
                    </h3>
                    <ul className="objectives-list">
                      {featuredProject.objectives.map((obj) => (
                        <li key={obj}>
                          <CheckCircle2 size={16} />
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="featured-panel">
                    <h3 className="block-heading">
                      <ListChecks size={18} />
                      <span>Key Features ({featuredProject.features.length})</span>
                    </h3>
                    <ol className="features-grid">
                      {featuredProject.features.map((feat, idx) => (
                        <li key={feat} className="feature-chip">
                          <span className="feature-num">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                <div className="future-roadmap">
                  <div className="future-header">
                    <h3 className="block-heading">
                      <Rocket size={18} />
                      <span>Future Improvements</span>
                    </h3>
                    <span className="planned-badge">
                      <Compass size={13} />
                      <span>Planned Enhancements</span>
                    </span>
                  </div>

                  <div className="future-grid">
                    {featuredProject.futureImprovements.map((item) => (
                      <div key={item} className="future-item">
                        <span className="future-dot" aria-hidden="true" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {subTab === 'more' && (
              <motion.div
                key="more"
                className="project-subpanel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
              >
                <div className="more-projects-head">
                  <h3 className="block-heading">
                    <FolderKanban size={18} />
                    <span>Additional Academic &amp; Hackathon Slots</span>
                  </h3>
                  <p className="screenshots-hint">
                    Editable project cards reserved for upcoming semester builds and competition prototypes.
                  </p>
                </div>

                <div className="compact-sample-grid">
                  {sampleProjects.map((project, index) => (
                    <Tilt3DCard
                      key={project.id}
                      as="article"
                      maxTilt={5}
                      scale={1.01}
                      className="compact-sample-card"
                    >
                      <div className="compact-sample-top">
                        <span className="sample-slot-pill">Project Slot 0{index + 1}</span>
                        <Layers size={18} className="sample-slot-icon" />
                      </div>
                      <h4>{project.title}</h4>
                      <p>{project.description}</p>

                      <div className="sample-tech-row">
                        {project.technologies.map((tech) => (
                          <span key={tech} className="tech-pill">
                            <Code size={11} />
                            <span>{tech}</span>
                          </span>
                        ))}
                      </div>

                      <div className="sample-actions-row">
                        <button
                          type="button"
                          className="btn btn-primary"
                          onClick={() => onExternalAction(project.demoUrl, `${project.title} Live Demo`)}
                        >
                          <ExternalLink size={15} />
                          <span>Live Demo</span>
                        </button>
                        <button
                          type="button"
                          className="btn btn-secondary"
                          onClick={() => onExternalAction(project.githubUrl, `${project.title} GitHub`)}
                        >
                          <Github size={15} />
                          <span>GitHub</span>
                        </button>
                      </div>
                    </Tilt3DCard>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
