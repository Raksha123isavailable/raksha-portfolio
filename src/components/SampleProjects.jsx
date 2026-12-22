import React from 'react';
import { motion } from 'framer-motion';
import { Code, ExternalLink, FolderKanban, Github, Layers } from 'lucide-react';
import { sampleProjects as defaultSampleProjects } from '../data/portfolioData';
import { Tilt3DCard } from './Tilt3DCard';
import './SampleProjects.css';

export function SampleProjects({
  sampleProjects = defaultSampleProjects,
  onExternalAction,
}) {
  return (
    <section id="more-projects" className="section section-alt">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-kicker">
            <FolderKanban size={14} />
            <span>05 / More Projects</span>
          </span>
          <h2 className="section-title">
            More <span className="gradient-text">Sample Projects</span>
          </h2>
          <p className="section-subtitle">
            Editable alternating project cards prepared for additional academic builds and
            hackathon prototypes.
          </p>
        </motion.div>

        <div className="sample-projects-list">
          {sampleProjects.map((project, index) => {
            const isReversed = index % 2 === 1;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Tilt3DCard
                  as="article"
                  maxTilt={4}
                  scale={1.01}
                  className={`sample-project-row card ${isReversed ? 'is-reversed' : ''}`}
                >
                  <div className="sample-thumb-pane">
                    <div className="sample-thumb-glow" aria-hidden="true" />
                    <Layers size={34} className="sample-thumb-icon" />
                    <span className="sample-slot-pill">
                      Project Slot 0{index + 1}
                    </span>
                  </div>

                  <div className="sample-content-pane">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>

                    <div className="sample-tech-row">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="tech-pill">
                          <Code size={12} />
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
                        <ExternalLink size={16} />
                        <span>Live Demo</span>
                      </button>
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => onExternalAction(project.githubUrl, `${project.title} GitHub`)}
                      >
                        <Github size={16} />
                        <span>GitHub</span>
                      </button>
                    </div>
                  </div>
                </Tilt3DCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
