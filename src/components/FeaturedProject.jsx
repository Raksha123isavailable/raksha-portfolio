import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  Camera,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  Compass,
  Database,
  FolderGit2,
  Github,
  Heart,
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
import { featuredProject as defaultFeaturedProject } from '../data/portfolioData';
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

const featureNotes = {
  'User Registration and Login':
    'Role-aware authentication separating Citizens, Administrators, Supervisors, and Cleaners/Workers with clean access boundaries.',
  'Citizen Issue Reporting':
    'Structured digital submission form enabling local residents to log community problems cleanly without paperwork.',
  'Uploading Photographs of Issues':
    'Supports attaching photographic evidence directly to issue reports for faster visual verification by authorities.',
  'Issue Categorization':
    'Organizes complaints by problem domain (Garbage Accumulation, Damaged Roads, Drainage, Water Supply, and Public Infrastructure).',
  'Complaint Status Tracking':
    'Real-time complaint lifecycle visibility across Pending, In Progress, and Resolved states.',
  'Admin Dashboard':
    'Central management console where Administrators review incoming complaints, oversee statistics, and route assignments.',
  'Supervisor Dashboard':
    'Dedicated workspace for Supervisors to coordinate field teams and verify resolution progress.',
  'Cleaner/Worker Dashboard':
    'Streamlined field view for cleaners and workers to inspect assigned complaints and update task completion.',
  'Complaint Assignment and Management':
    'Direct complaint routing from Admin queues to responsible Supervisors and field staff with status history.',
  'Pending and Completed Issue Statistics':
    'Aggregated counts tracking open pending complaints alongside completed resolutions.',
  'Monitoring and Reporting':
    'Centralized oversight connecting citizen reports with departmental accountability and resolution summaries.',
};

const LIKED_STORAGE_KEY = 'raksha_cit_liked_v1';

export function FeaturedProject({
  featuredProject = defaultFeaturedProject,
  onExternalAction,
}) {
  const [activeShotIndex, setActiveShotIndex] = useState(0);
  const [demoIssues, setDemoIssues] = useState(initialDemoIssues);
  const [newCategory, setNewCategory] = useState('Water Supply');
  const [newTitle, setNewTitle] = useState('');
  const [detailsOpen, setDetailsOpen] = useState(true);
  const [selectedFeature, setSelectedFeature] = useState(featuredProject.features[0]);
  const [liked, setLiked] = useState(() => {
    try {
      return window.localStorage.getItem(LIKED_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const activeShot = featuredProject.screenshots[activeShotIndex];

  useEffect(() => {
    try {
      window.localStorage.setItem(LIKED_STORAGE_KEY, String(liked));
    } catch {
      // Ignore storage write errors
    }
  }, [liked]);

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
        <div className="section-header">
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
          {/* Top Bar */}
          <div className="featured-top-bar">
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

            <div className="featured-top-actions">
              <button
                type="button"
                className={`btn btn-secondary btn-like-project ${liked ? 'is-liked' : ''}`}
                onClick={() => setLiked((prev) => !prev)}
                aria-pressed={liked}
              >
                <Heart size={16} fill={liked ? 'currentColor' : 'none'} />
                <span>{liked ? 'Liked' : 'Like Project'}</span>
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setDetailsOpen((prev) => !prev)}
                aria-expanded={detailsOpen}
              >
                {detailsOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                <span>{detailsOpen ? 'Details Open' : 'View Full Details'}</span>
              </button>

              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onExternalAction(featuredProject.githubUrl, 'GitHub Profile')}
              >
                <Github size={17} />
                <span>View on GitHub</span>
              </button>
            </div>
          </div>

          {/* Overview & Problem Statement — Always Open & Visible */}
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

          {detailsOpen && (
            <>

          {/* Animated 3-Tier System Architecture Flow */}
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

          {/* Interactive Role Simulation */}
          <div className="screenshots-section">
            <div className="screenshots-header">
              <div>
                <h3 className="block-heading">
                  <Monitor size={18} />
                  <span>Interactive System Workflow Preview</span>
                </h3>
                <p className="screenshots-hint">
                  Test reporting an issue in Citizen View, then switch roles to watch Admin stats
                  and Operations queues update live.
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

          {/* Objectives & Key Features */}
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
                <span>Key Features ({featuredProject.features.length}) — Tap to View Details</span>
              </h3>
              <ol className="features-grid">
                {featuredProject.features.map((feat, idx) => {
                  const isActive = selectedFeature === feat;
                  return (
                    <li key={feat}>
                      <button
                        type="button"
                        className={`feature-chip feature-chip-btn ${isActive ? 'is-selected' : ''}`}
                        onClick={() => setSelectedFeature(feat)}
                        aria-pressed={isActive}
                      >
                        <span className="feature-num">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span>{feat}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>

              {selectedFeature && (
                <div className="feature-detail-inspector" role="region" aria-live="polite">
                  <strong>{selectedFeature}</strong>
                  <p>
                    {featureNotes[selectedFeature] ||
                      'Core module of the Community Issue Tracker built with React.js, Python, and SQLite.'}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Future Improvements */}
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
            </>
          )}
        </div>
      </div>
    </section>
  );
}
